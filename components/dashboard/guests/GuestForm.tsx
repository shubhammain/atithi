
"use client";

import { useState, useEffect, useMemo } from 'react';
import type { Guest, WeddingEvent, GuestSide, GuestGroup } from '@/lib/types';
import { weddingEvents } from '@/lib/data';
import { GUEST_SIDES, GUEST_GROUPS } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface GuestFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (guest: Guest) => void;
  guest: Guest | null;
}

const suffixes = ['Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Shri', 'Smt.'];

export default function GuestForm({ isOpen, onClose, onSave, guest }: GuestFormProps) {
  const [leadGuestSuffix, setLeadGuestSuffix] = useState('Mr.');
  const [leadGuestName, setLeadGuestName] = useState('');
  const [side, setSide] = useState<GuestSide>('Bride');
  const [group, setGroup] = useState<GuestGroup>('Friend');
  const [accompanyingGuests, setAccompanyingGuests] = useState<string[]>([]);
  const [newAccompanying, setNewAccompanying] = useState('');
  const [assignedEvents, setAssignedEvents] = useState<string[]>([]);

  useEffect(() => {
    if (guest) {
      setLeadGuestSuffix(guest.leadGuestSuffix);
      setLeadGuestName(guest.leadGuestName);
      setAccompanyingGuests(guest.accompanyingGuests);
      setAssignedEvents(guest.assignedEvents);
      setSide(guest.side);
      setGroup(guest.group);
    } else {
      setLeadGuestSuffix('Mr.');
      setLeadGuestName('');
      setAccompanyingGuests([]);
      setAssignedEvents(weddingEvents.map(e => e.id)); // Select all by default for new guests
      setSide('Bride');
      setGroup('Friend');
    }
  }, [guest, isOpen]);

  const groupedEvents = useMemo(() => {
    return weddingEvents.reduce((acc, event) => {
      const date = event.date;
      if (!acc[date]) {
        acc[date] = [];
      }
      acc[date].push(event);
      return acc;
    }, {} as Record<string, WeddingEvent[]>);
  }, []);

  const handleAddAccompanying = () => {
    if (newAccompanying.trim()) {
      setAccompanyingGuests([...accompanyingGuests, newAccompanying.trim()]);
      setNewAccompanying('');
    }
  };

  const handleRemoveAccompanying = (index: number) => {
    setAccompanyingGuests(accompanyingGuests.filter((_, i) => i !== index));
  };

  const handleEventToggle = (eventId: string) => {
    setAssignedEvents(prev => 
      prev.includes(eventId) 
        ? prev.filter(id => id !== eventId) 
        : [...prev, eventId]
    );
  };
  
  const handleSelectAllEvents = () => setAssignedEvents(weddingEvents.map(e => e.id));
  const handleDeselectAllEvents = () => setAssignedEvents([]);
  
  const handleSelectDay = (date: string) => {
    const dayEventIds = groupedEvents[date].map(e => e.id);
    setAssignedEvents(prev => [...new Set([...prev, ...dayEventIds])]);
  };

  const handleSubmit = () => {
    if (!leadGuestName) {
      alert('Lead guest name is required.');
      return;
    }
    const guestData: Guest = {
      id: guest?.id || '',
      leadGuestSuffix,
      leadGuestName,
      accompanyingGuests,
      assignedEvents,
      uniqueCode: guest?.uniqueCode || '',
      side,
      group,
    };
    onSave(guestData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md md:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline">{guest ? 'Edit Guest' : 'Add New Guest'}</DialogTitle>
          <DialogDescription>
            Fill in the details and assign events for this guest party.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="leadGuestName">Lead Guest Name</Label>
            <div className="flex gap-2">
                <Select value={leadGuestSuffix} onValueChange={setLeadGuestSuffix}>
                    <SelectTrigger className="w-[120px]">
                        <SelectValue placeholder="Suffix" />
                    </SelectTrigger>
                    <SelectContent>
                        {suffixes.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                </Select>
                <Input 
                  id="leadGuestName" 
                  placeholder="Full Name"
                  value={leadGuestName} 
                  onChange={(e) => setLeadGuestName(e.target.value)} 
                  required 
                />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="side">Side</Label>
              <Select value={side} onValueChange={(v) => setSide(v as GuestSide)}>
                <SelectTrigger id="side">
                  <SelectValue placeholder="Select side" />
                </SelectTrigger>
                <SelectContent>
                  {GUEST_SIDES.map(s => <SelectItem key={s} value={s}>{s}'s Side</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="group">Group</Label>
              <Select value={group} onValueChange={(v) => setGroup(v as GuestGroup)}>
                <SelectTrigger id="group">
                  <SelectValue placeholder="Select group" />
                </SelectTrigger>
                <SelectContent>
                  {GUEST_GROUPS.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Accompanying Guests</Label>
            <div className="flex gap-2">
              <Input 
                value={newAccompanying} 
                onChange={(e) => setNewAccompanying(e.target.value)} 
                placeholder="Add guest name"
                onKeyDown={(e) => e.key === 'Enter' && handleAddAccompanying()}
              />
              <Button type="button" onClick={handleAddAccompanying}><Plus className="h-4 w-4 mr-2"/>Add</Button>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {accompanyingGuests.map((name, index) => (
                <Badge key={index} variant="secondary" className="flex items-center gap-1">
                  {name}
                  <button onClick={() => handleRemoveAccompanying(index)} className="rounded-full hover:bg-muted-foreground/20">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label>Assign Events</Label>
             <div className="flex items-center gap-2 text-sm mb-2">
                <Button variant="link" size="sm" onClick={handleSelectAllEvents} className="p-0 h-auto">Select All</Button>
                <span>|</span>
                <Button variant="link" size="sm" onClick={handleDeselectAllEvents} className="p-0 h-auto">Deselect All</Button>
            </div>
            <ScrollArea className="h-48 rounded-md border p-4">
              <div className="space-y-4">
                {Object.entries(groupedEvents).map(([date, eventsOnDate]) => (
                  <div key={date}>
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-semibold text-sm">{date}</h4>
                      <Button variant="link" size="sm" className="p-0 h-auto text-xs" onClick={() => handleSelectDay(date)}>
                        Select Day
                      </Button>
                    </div>
                    <Separator className="mb-3" />
                    <div className="space-y-3 pl-2">
                      {eventsOnDate.map(event => (
                        <div key={event.id} className="flex items-center space-x-3">
                          <Checkbox
                            id={`event-${event.id}`}
                            checked={assignedEvents.includes(event.id)}
                            onCheckedChange={() => handleEventToggle(event.id)}
                          />
                          <Label htmlFor={`event-${event.id}`} className="font-normal cursor-pointer">
                            {event.name} <span className="text-muted-foreground text-xs">({event.time})</span>
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          </DialogClose>
          <Button type="button" onClick={handleSubmit}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

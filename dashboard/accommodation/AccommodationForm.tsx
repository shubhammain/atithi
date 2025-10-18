
"use client";

import { useState, useEffect } from 'react';
import type { RoomAssignment, Guest } from '@/lib/types';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';

interface AccommodationFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (assignment: RoomAssignment) => void;
  assignment: RoomAssignment | null;
  guests: Guest[];
}

export default function AccommodationForm({ isOpen, onClose, onSave, assignment, guests }: AccommodationFormProps) {
  const [formData, setFormData] = useState<Partial<RoomAssignment>>(assignment || {});
  const { toast } = useToast();

  useEffect(() => {
    setFormData(assignment || { guestId: '', hotel: 'The Greenland Adventure Village and Resort, Ramtek' });
  }, [assignment, isOpen]);

  const handleChange = (id: string, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.guestId || !formData.hotel || !formData.roomNumber || !formData.checkIn || !formData.checkOut) {
      toast({
        variant: 'destructive',
        title: "Missing Fields",
        description: "Please fill out all fields before saving.",
      });
      return;
    }
    onSave(formData as RoomAssignment);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline">{assignment ? 'Edit Assignment' : 'Add Room Assignment'}</DialogTitle>
          <DialogDescription>
            Assign a room to a guest party.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="guestId">Guest</Label>
            <Select 
              value={formData.guestId} 
              onValueChange={(value) => handleChange('guestId', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a guest" />
              </SelectTrigger>
              <SelectContent>
                {guests.map(guest => (
                  <SelectItem key={guest.id} value={guest.id}>
                    {guest.leadGuestSuffix} {guest.leadGuestName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="hotel">Hotel</Label>
            <Input id="hotel" value={formData.hotel || ''} onChange={(e) => handleChange('hotel', e.target.value)} required />
          </div>
           <div className="space-y-2">
            <Label htmlFor="roomNumber">Room Number(s)</Label>
            <Input id="roomNumber" value={formData.roomNumber || ''} onChange={(e) => handleChange('roomNumber', e.target.value)} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="checkIn">Check-In Date</Label>
              <Input id="checkIn" type="text" placeholder="e.g., Nov 28, 2025" value={formData.checkIn || ''} onChange={(e) => handleChange('checkIn', e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="checkOut">Check-Out Date</Label>
              <Input id="checkOut" type="text" placeholder="e.g., Dec 1, 2025" value={formData.checkOut || ''} onChange={(e) => handleChange('checkOut', e.target.value)} required />
            </div>
          </div>
        </form>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          </DialogClose>
          <Button type="submit" onClick={handleSubmit}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

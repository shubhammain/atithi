
"use client";

import { useState, useMemo } from 'react';
import { weddingEvents as initialWeddingEvents } from "@/lib/data";
import type { WeddingEvent } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { PlusCircle, Filter, Calendar as CalendarIcon, X } from 'lucide-react';
import EditableEventCard from './EditableEventCard';
import EventForm from './EventForm';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const foodEventNames = ['Breakfast', 'Lunch', 'Hi-Tea', 'Dinner'];

export default function ManageSchedule() {
  const [events, setEvents] = useState<WeddingEvent[]>(initialWeddingEvents);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<WeddingEvent | null>(null);
  const [deletingEventId, setDeletingEventId] = useState<string | null>(null);

  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [eventTypeFilter, setEventTypeFilter] = useState<'all' | 'main' | 'food'>('all');

  const uniqueDates = useMemo(() => {
    const dates = new Set(events.map(event => event.date));
    return Array.from(dates).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
  }, [events]);

  const filteredEvents = useMemo(() => {
    return events
      .filter(event => {
        const dateMatch = selectedDates.length === 0 || selectedDates.includes(event.date);
        
        const typeMatch = eventTypeFilter === 'all' || 
          (eventTypeFilter === 'food' && foodEventNames.some(name => event.name.includes(name))) ||
          (eventTypeFilter === 'main' && !foodEventNames.some(name => event.name.includes(name)));

        return dateMatch && typeMatch;
      })
      .sort((a, b) => new Date(a.date + ' ' + a.time).getTime() - new Date(b.date + ' ' + b.time).getTime());
  }, [events, selectedDates, eventTypeFilter]);


  const handleAddNew = () => {
    setEditingEvent(null);
    setIsFormOpen(true);
  };

  const handleEdit = (event: WeddingEvent) => {
    setEditingEvent(event);
    setIsFormOpen(true);
  };

  const handleDeleteInitiate = (eventId: string) => {
    setDeletingEventId(eventId);
  };

  const handleDeleteConfirm = () => {
    if (deletingEventId) {
      setEvents(prev => prev.filter(event => event.id !== deletingEventId));
      setDeletingEventId(null);
    }
  };

  const handleSave = (eventToSave: WeddingEvent) => {
    if (editingEvent) {
      setEvents(prev => prev.map(e => e.id === eventToSave.id ? eventToSave : e));
    } else {
      setEvents(prev => [...prev, { ...eventToSave, id: `event-${Date.now()}` }]);
    }
    setIsFormOpen(false);
    setEditingEvent(null);
  };

  const handleDateFilterChange = (date: string) => {
    setSelectedDates(prev => 
      prev.includes(date) 
        ? prev.filter(d => d !== date)
        : [...prev, date]
    );
  }

  const clearFilters = () => {
    setSelectedDates([]);
    setEventTypeFilter('all');
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold font-headline">Manage Schedule</h2>
          <p className="text-muted-foreground">
              Add, edit, or remove events. Changes will be reflected in the guest app once saved.
          </p>
        </div>
        <div className="flex items-center justify-end gap-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon" className="md:w-auto md:px-4">
                        <CalendarIcon />
                        <span className='hidden md:inline md:ml-2'>Filter by Date</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuLabel>Select Dates</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {uniqueDates.map(date => (
                        <DropdownMenuCheckboxItem
                            key={date}
                            checked={selectedDates.includes(date)}
                            onSelect={(e) => e.preventDefault()}
                            onCheckedChange={() => handleDateFilterChange(date)}
                        >
                            {date}
                        </DropdownMenuCheckboxItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon" className="md:w-auto md:px-4">
                        <Filter />
                        <span className='hidden md:inline md:ml-2'>Filter by Type</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuLabel>Event Type</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuCheckboxItem checked={eventTypeFilter === 'all'} onCheckedChange={() => setEventTypeFilter('all')}>All Events</DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem checked={eventTypeFilter === 'main'} onCheckedChange={() => setEventTypeFilter('main')}>Main Events</DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem checked={eventTypeFilter === 'food'} onCheckedChange={() => setEventTypeFilter('food')}>Food Events</DropdownMenuCheckboxItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <Button onClick={handleAddNew}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Event
            </Button>
        </div>
      </div>
      
      {(selectedDates.length > 0 || eventTypeFilter !== 'all') && (
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>Active filters:</span>
          {selectedDates.map(date => <span key={date} className="bg-muted px-2 py-1 rounded-md">{date}</span>)}
          {eventTypeFilter !== 'all' && <span className="bg-muted px-2 py-1 rounded-md capitalize">{eventTypeFilter} Events</span>}
          <Button variant="ghost" size="sm" onClick={clearFilters} className="flex items-center gap-1">
            <X className="h-3 w-3" /> Clear all
          </Button>
        </div>
      )}

      <div className="space-y-6">
        {filteredEvents.length > 0 ? (
            filteredEvents.map(event => (
              <EditableEventCard 
                key={event.id} 
                event={event} 
                onEdit={() => handleEdit(event)}
                onDelete={() => handleDeleteInitiate(event.id)}
              />
            ))
        ) : (
            <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                <p>No events match the selected filters.</p>
            </div>
        )}
      </div>

      {isFormOpen && (
        <EventForm
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditingEvent(null);
          }}
          onSave={handleSave}
          event={editingEvent}
        />
      )}

      <AlertDialog open={!!deletingEventId} onOpenChange={(open) => !open && setDeletingEventId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to delete this event?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently remove the event from the schedule.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeletingEventId(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

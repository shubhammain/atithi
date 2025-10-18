
"use client";

import { useState, useEffect } from 'react';
import type { WeddingEvent } from '@/lib/types';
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
import { Textarea } from "@/components/ui/textarea";

interface EventFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: WeddingEvent) => void;
  event: WeddingEvent | null;
}

export default function EventForm({ isOpen, onClose, onSave, event }: EventFormProps) {
  const [formData, setFormData] = useState<Partial<WeddingEvent>>(event || {});

  useEffect(() => {
    setFormData(event || {});
  }, [event, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation
    if (!formData.name || !formData.date || !formData.time || !formData.venue) {
      alert("Please fill out all required fields.");
      return;
    }
    onSave(formData as WeddingEvent);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] md:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-headline">{event ? 'Edit Event' : 'Add New Event'}</DialogTitle>
          <DialogDescription>
            Fill in the details below. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
          <div className="space-y-2">
            <Label htmlFor="name">Event Name</Label>
            <Input id="name" value={formData.name || ''} onChange={handleChange} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input id="date" type="text" placeholder="e.g., November 29, 2025" value={formData.date || ''} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
                <Label htmlFor="time">Time</Label>
                <Input id="time" type="text" placeholder="e.g., 9:00 AM" value={formData.time || ''} onChange={handleChange} required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="venue">Venue</Label>
            <Input id="venue" value={formData.venue || ''} onChange={handleChange} required />
          </div>
            <div className="space-y-2">
                <Label htmlFor="venueLink">Venue Google Maps Link</Label>
                <Input id="venueLink" type="url" value={formData.venueLink || ''} onChange={handleChange} />
            </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" value={formData.description || ''} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dressCode">Dress Code</Label>
            <Input id="dressCode" value={formData.dressCode || ''} onChange={handleChange} />
          </div>
        </form>
         <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary" onClick={onClose}>
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" onClick={handleSubmit}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


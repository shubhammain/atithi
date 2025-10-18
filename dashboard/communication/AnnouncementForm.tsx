
"use client";

import { useState } from 'react';
import type { Announcement } from '@/lib/types';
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
import { Textarea } from "@/components/ui/textarea";
import { useToast } from '@/hooks/use-toast';

type AnnouncementFormData = Omit<Announcement, 'id' | 'sentAt'>;

interface AnnouncementFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (announcement: AnnouncementFormData) => void;
}

export default function AnnouncementForm({ isOpen, onClose, onSave }: AnnouncementFormProps) {
  const [formData, setFormData] = useState<Partial<AnnouncementFormData>>({ sentTo: 'All Guests' });
  const { toast } = useToast();

  const handleChange = (field: keyof AnnouncementFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.message || !formData.sentTo) {
      toast({ variant: 'destructive', title: 'Missing Fields', description: 'Please fill out all fields before sending.' });
      return;
    }
    onSave(formData as AnnouncementFormData);
    toast({ title: 'Announcement Sent!', description: `Your message has been sent to ${formData.sentTo}.`})
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-headline">Create New Announcement</DialogTitle>
          <DialogDescription>Compose a message to send to your wedding guests.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
          <div className="space-y-2">
            <Label htmlFor="sentTo">Recipient Group</Label>
            <Select value={formData.sentTo} onValueChange={(value) => handleChange('sentTo', value)}>
              <SelectTrigger id="sentTo">
                <SelectValue placeholder="Select a group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All Guests">All Guests</SelectItem>
                <SelectItem value="Bride's Side">Bride's Side</SelectItem>
                <SelectItem value="Groom's Side">Groom's Side</SelectItem>
                <SelectItem value="Specific Guests" disabled>Specific Guests (Coming Soon)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="title">Subject / Title</Label>
            <Input id="title" value={formData.title || ''} onChange={e => handleChange('title', e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" value={formData.message || ''} onChange={e => handleChange('message', e.target.value)} required rows={8}/>
          </div>
        </form>
        <DialogFooter>
          <DialogClose asChild><Button type="button" variant="secondary">Cancel</Button></DialogClose>
          <Button type="submit" onClick={handleSubmit}>Send Announcement</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

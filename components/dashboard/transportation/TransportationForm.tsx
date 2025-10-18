
"use client";

import { useState, useEffect } from 'react';
import type { TransportDetail } from '@/lib/types';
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
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2 } from 'lucide-react';

interface TransportationFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (transport: TransportDetail) => void;
  transport: TransportDetail | null;
}

export default function TransportationForm({ isOpen, onClose, onSave, transport }: TransportationFormProps) {
  const [formData, setFormData] = useState<Partial<TransportDetail>>(transport || {});
  const [schedule, setSchedule] = useState<{ time: string, note: string }[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    if (transport) {
      setFormData(transport);
      setSchedule(transport.schedule);
    } else {
      setFormData({
        contact: { name: '', phone: '' }
      });
      setSchedule([]);
    }
  }, [transport, isOpen]);

  const handleChange = (field: keyof TransportDetail, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleContactChange = (field: 'name' | 'phone', value: string) => {
    setFormData(prev => ({ ...prev, contact: { ...prev.contact, [field]: value } }));
  };

  const handleScheduleChange = (index: number, field: 'time' | 'note', value: string) => {
    const newSchedule = [...schedule];
    newSchedule[index][field] = value;
    setSchedule(newSchedule);
  };

  const addScheduleItem = () => {
    setSchedule([...schedule, { time: '', note: '' }]);
  };

  const removeScheduleItem = (index: number) => {
    setSchedule(schedule.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.vehicleType || !formData.totalSeats) {
        toast({ variant: 'destructive', title: 'Missing Fields', description: 'Vehicle type and total seats are required.'});
        return;
    }

    const finalData = { ...formData, schedule };
    onSave(finalData as TransportDetail);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-headline">{transport ? 'Edit Transport' : 'Add Transport Service'}</DialogTitle>
          <DialogDescription>
            Fill in the details for the transport service.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="vehicleType">Vehicle Type</Label>
              <Input id="vehicleType" value={formData.vehicleType || ''} onChange={e => handleChange('vehicleType', e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="totalSeats">Total Seats</Label>
              <Input id="totalSeats" type="number" value={formData.totalSeats || ''} onChange={e => handleChange('totalSeats', Number(e.target.value))} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pickupLocation">Pickup Location</Label>
              <Input id="pickupLocation" value={formData.pickupLocation || ''} onChange={e => handleChange('pickupLocation', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dropoffLocation">Dropoff Location</Label>
              <Input id="dropoffLocation" value={formData.dropoffLocation || ''} onChange={e => handleChange('dropoffLocation', e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="estimatedDuration">Estimated Duration</Label>
            <Input id="estimatedDuration" value={formData.estimatedDuration || ''} onChange={e => handleChange('estimatedDuration', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Schedule</Label>
            <div className='space-y-2'>
                {schedule.map((item, index) => (
                    <div key={index} className='flex items-center gap-2'>
                        <Input placeholder='Time (e.g., 2:00 PM)' value={item.time} onChange={e => handleScheduleChange(index, 'time', e.target.value)} />
                        <Input placeholder='Note' value={item.note} onChange={e => handleScheduleChange(index, 'note', e.target.value)} />
                        <Button type="button" variant="ghost" size="icon" onClick={() => removeScheduleItem(index)}><Trash2 className='h-4 w-4' /></Button>
                    </div>
                ))}
            </div>
            <Button type="button" variant="outline" size="sm" onClick={addScheduleItem}><Plus className='h-4 w-4 mr-2' />Add Stop/Time</Button>
          </div>
           <div className="space-y-2">
            <Label>Contact Person</Label>
            <div className='grid grid-cols-2 gap-4'>
                 <Input placeholder="Name" value={formData.contact?.name || ''} onChange={e => handleContactChange('name', e.target.value)} />
                 <Input placeholder="Phone" value={formData.contact?.phone || ''} onChange={e => handleContactChange('phone', e.target.value)} />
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


"use client";

import { useState, useEffect } from 'react';
import type { Vendor } from '@/lib/types';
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
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Switch } from '@/components/ui/switch';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';


interface VendorFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (vendor: Vendor) => void;
  vendor: Vendor | null;
}

const vendorCategories = ['Venue', 'Catering', 'Decorator', 'Photographer', 'Entertainment', 'Transportation', 'Other'];

export default function VendorForm({ isOpen, onClose, onSave, vendor }: VendorFormProps) {
  const [formData, setFormData] = useState<Partial<Vendor>>(vendor || { contact: { name: '', phone: '' }, status: 'Pending' });
  const { toast } = useToast();

  useEffect(() => {
    if (vendor) {
      setFormData(vendor);
    } else {
      setFormData({
        name: '',
        category: '',
        contact: { name: '', phone: '' },
        totalCost: 0,
        amountPaid: 0,
        status: 'Pending',
        reminder: false,
      });
    }
  }, [vendor, isOpen]);

  const handleChange = (field: keyof Omit<Vendor, 'contact' | 'dueDate'>, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  const handleDateChange = (date: Date | undefined) => {
    setFormData(prev => ({ ...prev, dueDate: date }));
  };

  const handleContactChange = (field: 'name' | 'phone', value: string) => {
    setFormData(prev => ({ ...prev, contact: { ...prev.contact, [field]: value } }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.category || !formData.totalCost) {
      toast({ variant: 'destructive', title: 'Missing Fields', description: 'Name, category, and total cost are required.' });
      return;
    }
    onSave(formData as Vendor);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-headline">{vendor ? 'Edit Vendor' : 'Add New Vendor'}</DialogTitle>
          <DialogDescription>Fill in the vendor's details and budget information.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2">
                <Label htmlFor="name">Vendor Name</Label>
                <Input id="name" value={formData.name || ''} onChange={e => handleChange('name', e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={formData.category} onValueChange={(value) => handleChange('category', value)}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                        {vendorCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                    </SelectContent>
                </Select>
              </div>
          </div>
           <div className="space-y-2">
            <Label>Contact Person</Label>
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="Name" value={formData.contact?.name || ''} onChange={e => handleContactChange('name', e.target.value)} />
              <Input placeholder="Phone" value={formData.contact?.phone || ''} onChange={e => handleContactChange('phone', e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Budget</Label>
            <div className="grid grid-cols-2 gap-4">
              <Input type="number" placeholder="Total Cost" value={formData.totalCost || ''} onChange={e => handleChange('totalCost', Number(e.target.value))} />
              <Input type="number" placeholder="Amount Paid" value={formData.amountPaid || ''} onChange={e => handleChange('amountPaid', Number(e.target.value))} />
            </div>
          </div>
           <div className="space-y-2">
            <Label htmlFor="status">Payment Status</Label>
            <Select value={formData.status} onValueChange={(value) => handleChange('status', value)}>
                <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Partially Paid">Partially Paid</SelectItem>
                    <SelectItem value="Paid">Paid</SelectItem>
                </SelectContent>
            </Select>
          </div>
           <div className="space-y-2">
                <Label htmlFor="dob">Payment Due Date</Label>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn(
                                "w-full justify-start text-left font-normal",
                                !formData.dueDate && "text-muted-foreground"
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {formData.dueDate ? format(formData.dueDate, "PPP") : <span>Pick a date</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                        <Calendar
                            mode="single"
                            selected={formData.dueDate}
                            onSelect={handleDateChange}
                            initialFocus
                        />
                    </PopoverContent>
                </Popover>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                    <Label htmlFor="reminder">Set Payment Reminder</Label>
                    <p className='text-xs text-muted-foreground'>Get a notification before the due date.</p>
                </div>
                <Switch
                    id="reminder"
                    checked={formData.reminder}
                    onCheckedChange={(checked) => handleChange('reminder', checked)}
                />
            </div>
        </form>
        <DialogFooter>
          <DialogClose asChild><Button type="button" variant="secondary">Cancel</Button></DialogClose>
          <Button type="submit" onClick={handleSubmit}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

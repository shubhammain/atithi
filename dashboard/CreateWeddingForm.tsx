
"use client";

import { useState } from 'react';
import type { WeddingProject } from '@/lib/types';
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
import { useToast } from '@/hooks/use-toast';

interface CreateWeddingFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (projectData: Omit<WeddingProject, 'id' | 'guestCount'>) => void;
}

export default function CreateWeddingForm({ isOpen, onClose, onSave }: CreateWeddingFormProps) {
  const [coupleNames, setCoupleNames] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [city, setCity] = useState('');
  const [templateName, setTemplateName] = useState('');
  const { toast } = useToast();

  const handleSubmit = () => {
    if (!coupleNames || !weddingDate || !city || !templateName) {
      toast({
        variant: 'destructive',
        title: 'Missing Fields',
        description: 'Please fill out all fields to create a new wedding project.'
      });
      return;
    }
    onSave({ coupleNames, weddingDate, city, templateName });
    // Reset form fields after saving
    setCoupleNames('');
    setWeddingDate('');
    setCity('');
    setTemplateName('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline">Create New Wedding Project</DialogTitle>
          <DialogDescription>
            Enter the details for the new wedding.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="coupleNames">Couple's Names (e.g., Shreya & Shubham)</Label>
            <Input id="coupleNames" value={coupleNames} onChange={(e) => setCoupleNames(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="weddingDate">Wedding Date (e.g., November 30, 2025)</Label>
            <Input id="weddingDate" value={weddingDate} onChange={(e) => setWeddingDate(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="templateName">Template Name (e.g., Modern Minimalist)</Label>
            <Input id="templateName" value={templateName} onChange={(e) => setTemplateName(e.target.value)} required />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          </DialogClose>
          <Button type="button" onClick={handleSubmit}>Create Project</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

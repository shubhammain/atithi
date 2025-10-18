
"use client";

import { useState, useEffect } from 'react';
import type { PlannerUser, PlannerDepartment } from '@/lib/types';
import { PLANNER_DEPARTMENTS } from '@/lib/types';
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

interface PlannerFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (planner: PlannerUser) => void;
  planner: PlannerUser | null;
}

export default function PlannerForm({ isOpen, onClose, onSave, planner }: PlannerFormProps) {
  const [formData, setFormData] = useState<Partial<PlannerUser>>(planner || {});
  const { toast } = useToast();

  useEffect(() => {
    setFormData(planner || { department: 'Guest List' });
  }, [planner, isOpen]);

  const handleChange = (field: keyof PlannerUser, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.department) {
      toast({
        variant: 'destructive',
        title: "Missing Fields",
        description: "Please fill out all fields.",
      });
      return;
    }
    onSave(formData as PlannerUser);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline">{planner ? 'Edit Planner' : 'Invite New Planner'}</DialogTitle>
          <DialogDescription>
            {planner ? 'Update the details for this team member.' : 'Enter the details for the new team member and assign their department.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" value={formData.name || ''} onChange={(e) => handleChange('name', e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" value={formData.email || ''} onChange={(e) => handleChange('email', e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="department">Department</Label>
            <Select 
              value={formData.department} 
              onValueChange={(value) => handleChange('department', value as PlannerDepartment)}
              disabled={planner?.id === 'planner-1'}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a department" />
              </SelectTrigger>
              <SelectContent>
                {PLANNER_DEPARTMENTS.map(dept => (
                  <SelectItem key={dept} value={dept}>
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {planner?.id === 'planner-1' && <p className='text-xs text-muted-foreground pt-1'>The Admin department cannot be changed.</p>}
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

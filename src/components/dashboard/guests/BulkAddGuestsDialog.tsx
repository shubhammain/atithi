
"use client";

import { useState } from 'react';
import type { Guest, GuestSide, GuestGroup } from '@/lib/types';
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from '@/hooks/use-toast';
import { weddingEvents } from '@/lib/data';

interface BulkAddGuestsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newGuests: Omit<Guest, 'id' | 'uniqueCode' | 'rsvpStatus'>[]) => void;
}

const suffixes = ['Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Shri', 'Smt.'];

export default function BulkAddGuestsDialog({ isOpen, onClose, onSave }: BulkAddGuestsDialogProps) {
  const [guestData, setGuestData] = useState('');
  const { toast } = useToast();

  const handleImport = () => {
    if (!guestData.trim()) {
      toast({ variant: 'destructive', title: 'No Data', description: 'Please paste guest data into the text area.' });
      return;
    }

    const lines = guestData.trim().split('\n');
    const newGuests: Omit<Guest, 'id' | 'uniqueCode' | 'rsvpStatus'>[] = [];
    let errors: string[] = [];

    lines.forEach((line, index) => {
      const parts = line.split(',').map(p => p.trim());
      if (parts.length < 4) {
        errors.push(`Line ${index + 1}: Not enough data. Required: Suffix, Name, Side, Group.`);
        return;
      }

      const [suffix, name, side, group, ...accompanying] = parts;

      if (!suffixes.includes(suffix)) {
          errors.push(`Line ${index + 1}: Invalid suffix "${suffix}". Use one of: ${suffixes.join(', ')}`);
          return;
      }

      if (!GUEST_SIDES.includes(side as any)) {
          errors.push(`Line ${index + 1}: Invalid side "${side}". Use "Bride" or "Groom".`);
          return;
      }

      if (!GUEST_GROUPS.includes(group as any)) {
          errors.push(`Line ${index + 1}: Invalid group "${group}". Use one of: ${GUEST_GROUPS.join(', ')}`);
          return;
      }
      
      newGuests.push({
        leadGuestSuffix: suffix,
        leadGuestName: name,
        side: side as GuestSide,
        group: group as GuestGroup,
        accompanyingGuests: accompanying.filter(Boolean),
        assignedEvents: weddingEvents.map(e => e.id), // Assign all events by default
      });
    });

    if (errors.length > 0) {
      toast({
        variant: 'destructive',
        title: `Found ${errors.length} error(s) in your data`,
        description: (
          <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
            <code className="text-white">{errors.slice(0, 3).join('\n')}</code>
          </pre>
        ),
      });
      return;
    }

    onSave(newGuests);
    toast({
        title: 'Import Successful',
        description: `Successfully added ${newGuests.length} new guest parties.`
    })
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-headline">Bulk Add Guests</DialogTitle>
          <DialogDescription>
            Paste guest data below. Each line should represent one guest party.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <div className="space-y-2">
                <Label htmlFor="guest-data">Guest Data (CSV Format)</Label>
                <Textarea
                    id="guest-data"
                    rows={10}
                    value={guestData}
                    onChange={(e) => setGuestData(e.target.value)}
                    placeholder="Mr.,John Doe,Groom,Friend,Jane Doe,Sam Doe Jr.&#10;Mrs.,Priya Sharma,Bride,Immediate Family"
                />
            </div>
            <div className="text-xs text-muted-foreground p-4 bg-secondary/50 rounded-md">
                <p className="font-semibold mb-2">Format Guide:</p>
                <p><code className="font-mono">Suffix,Lead Guest Name,Side,Group,Accompanying Guest 1,Accompanying Guest 2,...</code></p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><span className="font-semibold">Side:</span> Must be 'Bride' or 'Groom'.</li>
                    <li><span className="font-semibold">Group:</span> Must be one of: {GUEST_GROUPS.join(', ')}.</li>
                    <li>Each new guest party must be on a new line.</li>
                </ul>
            </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">Cancel</Button>
          </DialogClose>
          <Button type="button" onClick={handleImport}>Preview & Import Guests</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

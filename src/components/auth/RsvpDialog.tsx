
"use client";

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/AuthContext';
import { initialGuests } from '@/lib/data';
import type { Guest, RsvpStatus } from '@/lib/types';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

const RSVP_COMPLETED_KEY = 'vivahaRsvpCompleted';

interface RsvpDialogProps {
  onComplete: () => void;
}

export default function RsvpDialog({ onComplete }: RsvpDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [guest, setGuest] = useState<Guest | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const { isAuthenticated, isPlannerAuthenticated, guestId, logout } = useAuth();

  useEffect(() => {
    if (isAuthenticated && !isPlannerAuthenticated && guestId) {
      const isRsvpCompleted = localStorage.getItem(`${RSVP_COMPLETED_KEY}_${guestId}`);
      const foundGuest = initialGuests.find(g => g.id === guestId);

      if (!isRsvpCompleted && foundGuest) {
        setGuest(foundGuest);
        setIsOpen(true);
      } else if (isRsvpCompleted) {
        onComplete();
      }
    }
  }, [isAuthenticated, isPlannerAuthenticated, guestId, onComplete]);
  
  const handleDecline = () => {
    if (!guest) return;
    
    // Save the declined status so planners know
    localStorage.setItem(`${guest.id}_rsvpStatus`, 'Declined');
    localStorage.setItem(`${RSVP_COMPLETED_KEY}_${guest.id}`, 'true');

    setIsOpen(false);

    toast({
      title: "Response Saved",
      description: "Thank you for letting us know. We'll miss you!",
    });
    
    logout();
  }

  const handleRsvp = (status: RsvpStatus) => {
    if (!guest) return;

    setIsSaving(true);
    try {
      // In a real app, this would be an API call to the backend.
      // For this prototype, we'll just simulate it and use localStorage.
      console.log(`Simulating RSVP update for ${guest.leadGuestName} to ${status}`);
      
      // Find the guest in our mock data and update their status
      const guestIndex = initialGuests.findIndex(g => g.id === guest.id);
      if (guestIndex !== -1) {
        initialGuests[guestIndex].rsvpStatus = status;
      }

      localStorage.setItem(`${guest.id}_rsvpStatus`, status);
      localStorage.setItem(`${RSVP_COMPLETED_KEY}_${guest.id}`, 'true');

      toast({
        title: "Thank you for your response!",
        description: `Your RSVP has been recorded as "${status}".`,
      });

      setIsSaving(false);
      setIsOpen(false);
      onComplete();

    } catch (error) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: "Could not save your RSVP. Please try again.",
      });
      setIsSaving(false);
    }
  };

  if (!isOpen || !guest) return null;

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md" hideCloseButton>
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Will you be joining us?</DialogTitle>
          <DialogDescription>
            Please let us know if you can make it to celebrate with Shreya & Shubham. Your response will help us finalize the arrangements.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-col sm:flex-col sm:space-x-0 gap-2">
            <Button onClick={() => handleRsvp('Confirmed')} disabled={isSaving} size="lg">
                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                I will attend
            </Button>
            <Button onClick={() => handleRsvp('Pending')} disabled={isSaving} size="lg" variant="secondary">
                I might attend
            </Button>
            <Button onClick={handleDecline} disabled={isSaving} size="lg" variant="outline">
                I can't attend
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

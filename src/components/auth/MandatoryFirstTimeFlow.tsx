
"use client";

import { useState, useCallback, useEffect } from 'react';
import MandatoryProfileSetup from './MandatoryProfileSetup';
import RsvpDialog from './RsvpDialog';
import { useAuth } from '@/context/AuthContext';

type FlowStep = 'rsvp' | 'profile' | 'done';

const RSVP_COMPLETED_KEY = 'vivahaRsvpCompleted';
const PROFILE_SETUP_KEY = 'vivahaProfileCompleted';


export default function MandatoryFirstTimeFlow() {
  const [step, setStep] = useState<FlowStep>('done');
  const { isAuthenticated, isPlannerAuthenticated, guestId } = useAuth();
  
  useEffect(() => {
    if (isAuthenticated && !isPlannerAuthenticated && guestId) {
        const isRsvpDone = localStorage.getItem(`${RSVP_COMPLETED_KEY}_${guestId}`);
        const isProfileDone = localStorage.getItem(`${PROFILE_SETUP_KEY}_${guestId}`);

        if (!isRsvpDone) {
            setStep('rsvp');
        } else if (!isProfileDone) {
            setStep('profile');
        } else {
            setStep('done');
        }
    }
  }, [isAuthenticated, isPlannerAuthenticated, guestId]);


  const handleRsvpComplete = useCallback(() => {
    setStep('profile');
  }, []);
  
  const handleProfileComplete = useCallback(() => {
    setStep('done');
  }, []);

  if (step === 'rsvp') {
    return <RsvpDialog onComplete={handleRsvpComplete} />;
  }

  if (step === 'profile') {
    return <MandatoryProfileSetup onComplete={handleProfileComplete} />;
  }

  return null;
}

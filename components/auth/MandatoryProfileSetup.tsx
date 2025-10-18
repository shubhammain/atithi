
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from '@/hooks/use-toast';
import { Loader2, User, Image as ImageIcon, Soup, Minus, Plus, Users } from 'lucide-react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { initialGuests } from '@/lib/data';
import type { Guest } from '@/lib/types';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const PROFILE_SETUP_KEY = 'vivahaProfileCompleted';

function fileToDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function MandatoryProfileSetup({ onComplete }: { onComplete: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [guest, setGuest] = useState<Guest | null>(null);
  
  // Form state
  const [guestPhoto, setGuestPhoto] = useState<File | null>(null);
  const [guestPhotoPreview, setGuestPhotoPreview] = useState<string | null>(null);
  const [accompanyingCount, setAccompanyingCount] = useState(0);
  const [foodPreference, setFoodPreference] = useState<'veg' | 'non-veg'>('veg');

  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();
  const { isAuthenticated, isPlannerAuthenticated, guestId } = useAuth();
  const router = useRouter();
  
  const maxAccompanyingGuests = guest ? guest.accompanyingGuests.length : 0;

  useEffect(() => {
    if (isAuthenticated && !isPlannerAuthenticated && guestId) {
        const isProfileSetup = localStorage.getItem(`${PROFILE_SETUP_KEY}_${guestId}`);
        const foundGuest = initialGuests.find(g => g.id === guestId);
        
        if (!isProfileSetup && foundGuest) {
          setGuest(foundGuest);
          setAccompanyingCount(foundGuest.accompanyingGuests.length); // Default to the max allowed
          setIsOpen(true);
        } else if (isProfileSetup) {
            onComplete();
        }
    }
  }, [isAuthenticated, isPlannerAuthenticated, guestId, onComplete]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setGuestPhoto(file);
      const objectUrl = URL.createObjectURL(file);
      setGuestPhotoPreview(objectUrl);
    }
  };
  
  const handleAccompanyingChange = (amount: number) => {
    setAccompanyingCount(prev => {
        const newCount = prev + amount;
        if (newCount < 0 || newCount > maxAccompanyingGuests) {
            return prev;
        }
        return newCount;
    });
  };


  const handleSaveProfile = async () => {
    if (!guestPhoto) {
      toast({
        variant: 'destructive',
        title: t('auth.toast.incomplete.title'),
        description: t('auth.toast.incomplete.descriptionPhoto'),
      });
      return;
    }
    if (!guest) return;

    setIsSaving(true);
    try {
      const photoDataUri = await fileToDataUri(guestPhoto);
      
      // In a real app, this would be a database call. For now, localStorage.
      localStorage.setItem('vivahaGuestName', guest.leadGuestName);
      localStorage.setItem('vivahaGuestPhoto', photoDataUri);
      localStorage.setItem(`${PROFILE_SETUP_KEY}_${guest.id}`, 'true');
      localStorage.setItem(`${guest.id}_foodPreference`, foodPreference);
      localStorage.setItem(`${guest.id}_accompanyingCount`, String(accompanyingCount));
      
      toast({
        title: t('auth.toast.success.title', { name: guest.leadGuestName }),
        description: t('auth.toast.success.description'),
      });
      
      setIsSaving(false);
      setIsOpen(false);
      onComplete();
      router.refresh(); 

    } catch (error) {
      toast({
        variant: 'destructive',
        title: t('auth.toast.failed.title'),
        description: t('auth.toast.failed.description'),
      });
      setIsSaving(false);
    }
  };
  
  if (!isOpen || !guest) return null;

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md" hideCloseButton>
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">{t('auth.title', { name: guest.leadGuestName })}</DialogTitle>
          <DialogDescription>
            {t('auth.description')}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
            <div className="space-y-2">
                <Label className="flex items-center gap-2"><User /> {t('auth.nameLabel')}</Label>
                <Input value={guest.leadGuestName} disabled />
            </div>

            <div className="space-y-3">
                 <Label className="flex items-center gap-2"><Users /> {t('auth.accompanyingLabel')}</Label>
                 <div className="flex items-center justify-between rounded-lg border p-3">
                    <p className="text-sm">{t('auth.accompanyingDescription', { max: maxAccompanyingGuests })}</p>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleAccompanyingChange(-1)} disabled={accompanyingCount === 0}><Minus/></Button>
                        <span className="font-bold text-lg w-8 text-center">{accompanyingCount}</span>
                        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleAccompanyingChange(1)} disabled={accompanyingCount === maxAccompanyingGuests}><Plus/></Button>
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <Label className="flex items-center gap-2"><Soup /> {t('auth.foodLabel')}</Label>
                <RadioGroup defaultValue="veg" value={foodPreference} onValueChange={(value: 'veg' | 'non-veg') => setFoodPreference(value)} className="grid grid-cols-2 gap-4">
                    <div>
                        <RadioGroupItem value="veg" id="veg" className="peer sr-only" />
                        <Label htmlFor="veg" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                            {t('auth.veg')}
                        </Label>
                    </div>
                     <div>
                        <RadioGroupItem value="non-veg" id="non-veg" className="peer sr-only" />
                        <Label htmlFor="non-veg" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                             {t('auth.nonVeg')}
                        </Label>
                    </div>
                </RadioGroup>
            </div>

            <div className="space-y-2">
                <Label htmlFor="photo" className="flex items-center gap-2"><ImageIcon /> {t('auth.photoLabel')}</Label>
                <Input id="photo" type="file" accept="image/*" onChange={handlePhotoChange} />
                 {guestPhotoPreview && (
                    <div className="flex justify-center pt-2">
                    <Image src={guestPhotoPreview} alt={t('auth.photoPreviewAlt')} width={100} height={100} className="rounded-full object-cover aspect-square border-4 border-accent" />
                    </div>
                )}
            </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSaveProfile} disabled={isSaving} className="w-full">
            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t('auth.saveButton')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Add hideCloseButton prop to DialogContent
declare module "@radix-ui/react-dialog" {
    interface DialogContentProps {
        hideCloseButton?: boolean;
    }
}

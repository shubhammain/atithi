
"use client";

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Check, Mail, Minus, Plus, Soup, Users, User, Venus, Mars, PersonStanding, CalendarDays } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { initialGuests, weddingEvents } from '@/lib/data';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';
import { format, differenceInDays, parse } from 'date-fns';
import type { RsvpStatus } from '@/lib/types';

function fileToDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function ProfileForm() {
    const { guestId } = useAuth();
    const { toast } = useToast();
    
    const [name, setName] = useState('');
    const [profilePicture, setProfilePicture] = useState('');
    const [gender, setGender] = useState<'male' | 'female' | 'other' | undefined>();
    const [dob, setDob] = useState<Date | undefined>();
    const [accompanyingCount, setAccompanyingCount] = useState(0);
    const [maxAccompanyingGuests, setMaxAccompanyingGuests] = useState(0);
    const [foodPreference, setFoodPreference] = useState<'veg' | 'non-veg'>('veg');
    const [rsvpStatus, setRsvpStatus] = useState<RsvpStatus>('Pending');

    const [isSaving, setIsSaving] = useState(false);

    const firstEventDate = parse(`${weddingEvents[0].date} ${weddingEvents[0].time}`, 'MMMM d, yyyy h:mm a', new Date());
    const isDietaryChangeLocked = differenceInDays(firstEventDate, new Date()) <= 5;

    useEffect(() => {
        if (guestId) {
            const guest = initialGuests.find(g => g.id === guestId);
            if (guest) {
                setMaxAccompanyingGuests(guest.accompanyingGuests.length);
            }
            
            setName(localStorage.getItem('vivahaGuestName') || guest?.leadGuestName || '');
            setProfilePicture(localStorage.getItem('vivahaGuestPhoto') || `https://api.dicebear.com/7.x/pixel-art/svg?seed=${name}&backgroundColor=transparent`);
            setGender(localStorage.getItem(`${guestId}_gender`) as any);
            const storedDob = localStorage.getItem(`${guestId}_dob`);
            if(storedDob) setDob(new Date(storedDob));
            setAccompanyingCount(Number(localStorage.getItem(`${guestId}_accompanyingCount`) || guest?.accompanyingGuests.length || 0));
            setFoodPreference((localStorage.getItem(`${guestId}_foodPreference`) as any) || 'veg');
            setRsvpStatus((localStorage.getItem(`${guestId}_rsvpStatus`) as RsvpStatus) || guest?.rsvpStatus || 'Pending');
        }
    }, [guestId, name]);

    const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const dataUri = await fileToDataUri(file);
            setProfilePicture(dataUri);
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
    
    const handleSaveChanges = () => {
        if (!guestId) return;
        setIsSaving(true);
        try {
            localStorage.setItem('vivahaGuestName', name);
            localStorage.setItem('vivahaGuestPhoto', profilePicture);
            if(gender) localStorage.setItem(`${guestId}_gender`, gender);
            if(dob) localStorage.setItem(`${guestId}_dob`, dob.toISOString());
            localStorage.setItem(`${guestId}_accompanyingCount`, String(accompanyingCount));
            localStorage.setItem(`${guestId}_foodPreference`, foodPreference);
            localStorage.setItem(`${guestId}_rsvpStatus`, rsvpStatus);

            // Also update the mock data source
             const guestIndex = initialGuests.findIndex(g => g.id === guestId);
            if (guestIndex !== -1) {
                initialGuests[guestIndex].rsvpStatus = rsvpStatus;
            }
            
            toast({
                title: "Profile Updated",
                description: "Your changes have been saved successfully.",
            });
        } catch (error) {
             toast({
                variant: 'destructive',
                title: "Update Failed",
                description: "Could not save your changes. Please try again.",
            });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Profile Settings</CardTitle>
                <CardDescription>Manage your preferences and profile information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                     <Avatar className="h-20 w-20">
                        <AvatarImage src={profilePicture} alt={name} />
                        <AvatarFallback>{name ? name.charAt(0).toUpperCase() : 'G'}</AvatarFallback>
                    </Avatar>
                     <div className="space-y-2">
                        <Label htmlFor="photo-upload">Change Picture</Label>
                        <Input id="photo-upload" type="file" accept="image/*" onChange={handlePhotoChange} />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center gap-2"><User /> Name</Label>
                    <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                
                 <div className="space-y-2">
                    <Label className="flex items-center gap-2"><Mail /> RSVP Status</Label>
                     <RadioGroup value={rsvpStatus} onValueChange={(v: any) => setRsvpStatus(v)} className="grid grid-cols-3 gap-4">
                        <Label htmlFor="confirmed" className="flex flex-col text-center items-center justify-center gap-2 rounded-md border-2 border-muted bg-popover p-3 peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                            <RadioGroupItem value="Confirmed" id="confirmed" className="peer sr-only"/> <Check /> Attending
                        </Label>
                        <Label htmlFor="pending" className="flex flex-col text-center items-center justify-center gap-2 rounded-md border-2 border-muted bg-popover p-3 peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                           <RadioGroupItem value="Pending" id="pending" className="peer sr-only"/> ? Maybe
                        </Label>
                         <Label htmlFor="declined" className="flex flex-col text-center items-center justify-center gap-2 rounded-md border-2 border-muted bg-popover p-3 peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                           <RadioGroupItem value="Declined" id="declined" className="peer sr-only"/> X Not Attending
                        </Label>
                    </RadioGroup>
                </div>
                
                <div className="space-y-2">
                    <Label className="flex items-center gap-2">Gender</Label>
                     <RadioGroup value={gender} onValueChange={(v: any) => setGender(v)} className="grid grid-cols-3 gap-4">
                        <Label htmlFor="male" className="flex items-center justify-center gap-2 rounded-md border-2 border-muted bg-popover p-3 peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                            <RadioGroupItem value="male" id="male" className="peer sr-only"/> <Mars /> Male
                        </Label>
                        <Label htmlFor="female" className="flex items-center justify-center gap-2 rounded-md border-2 border-muted bg-popover p-3 peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                           <RadioGroupItem value="female" id="female" className="peer sr-only"/> <Venus /> Female
                        </Label>
                         <Label htmlFor="other" className="flex items-center justify-center gap-2 rounded-md border-2 border-muted bg-popover p-3 peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                           <RadioGroupItem value="other" id="other" className="peer sr-only"/> <PersonStanding /> Other
                        </Label>
                    </RadioGroup>
                </div>
                
                <div className="space-y-2">
                    <Label htmlFor="dob" className="flex items-center gap-2"><CalendarDays /> Date of Birth</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start text-left font-normal">
                                {dob ? format(dob, 'PPP') : <span>Pick a date</span>}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" selected={dob} onSelect={setDob} initialFocus />
                        </PopoverContent>
                    </Popover>
                </div>
                
                <div className="space-y-3">
                 <Label className="flex items-center gap-2"><Users /> Accompanying Guests</Label>
                 <div className="flex items-center justify-between rounded-lg border p-3">
                    <p className="text-sm text-muted-foreground">You can bring up to {maxAccompanyingGuests} guests.</p>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleAccompanyingChange(-1)} disabled={accompanyingCount === 0}><Minus/></Button>
                        <span className="font-bold text-lg w-8 text-center">{accompanyingCount}</span>
                        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleAccompanyingChange(1)} disabled={accompanyingCount === maxAccompanyingGuests}><Plus/></Button>
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <Label className="flex items-center gap-2"><Soup /> Dietary Preference</Label>
                <RadioGroup disabled={isDietaryChangeLocked} value={foodPreference} onValueChange={(value: 'veg' | 'non-veg') => setFoodPreference(value)} className="grid grid-cols-2 gap-4">
                    <div>
                        <RadioGroupItem value="veg" id="veg" className="peer sr-only" />
                        <Label htmlFor="veg" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                           Vegetarian
                        </Label>
                    </div>
                     <div>
                        <RadioGroupItem value="non-veg" id="non-veg" className="peer sr-only" />
                        <Label htmlFor="non-veg" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                             Non-Vegetarian
                        </Label>
                    </div>
                </RadioGroup>
                {isDietaryChangeLocked && <p className="text-xs text-muted-foreground text-center pt-1">Dietary preferences can no longer be changed.</p>}
            </div>

            </CardContent>
            <CardFooter>
                <Button className="w-full" onClick={handleSaveChanges} disabled={isSaving}>
                    {isSaving ? "Saving..." : "Save Changes"}
                </Button>
            </CardFooter>
        </Card>
    );
}

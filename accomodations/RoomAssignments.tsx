
"use client";

import { useState, useMemo } from 'react';
import { initialRoomAssignments, initialGuests } from '@/lib/data';
import type { RoomAssignment } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Building, CalendarDays, KeyRound, Search, User } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Separator } from '../ui/separator';

export default function RoomAssignments() {
  const [searchTerm, setSearchTerm] = useState('');
  const { t } = useLanguage();
  const { guestId } = useAuth();

  const allAssignments = useMemo(() => initialRoomAssignments.map(assignment => {
    const guest = initialGuests.find(g => g.id === assignment.guestId);
    return {
      ...assignment,
      guestName: guest ? `${guest.leadGuestSuffix} ${guest.leadGuestName}` : 'Unknown Guest'
    }
  }), []);

  const myAssignment = useMemo(() => {
    if (!guestId) return null;
    return allAssignments.find(a => a.guestId === guestId);
  }, [guestId, allAssignments]);

  const filteredAssignments = useMemo(() => {
    if (!searchTerm) return [];
    return allAssignments.filter(assignment =>
      assignment.guestName.toLowerCase().includes(searchTerm.toLowerCase()) && assignment.guestId !== guestId
    );
  }, [searchTerm, allAssignments, guestId]);


  const renderAssignmentCard = (assignment: any, isMyRoom: boolean = false) => (
     <Card key={assignment.id} className={isMyRoom ? "bg-accent border-2 border-primary/50" : "bg-card border-2 border-accent/50 shadow-lg"}>
      <CardHeader>
        <CardTitle className="flex items-center gap-3 font-headline">
          <User className="text-primary" />
          {assignment.guestName}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-muted-foreground">
        <div className="flex items-center gap-3">
          <Building className="h-5 w-5" />
          <span>{assignment.hotel}</span>
        </div>
        <div className="flex items-center gap-3">
          <KeyRound className="h-5 w-5" />
          <span className="font-bold text-foreground text-lg">{t('accommodations.roomLabel')}: {assignment.roomNumber}</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <CalendarDays className="h-5 w-5" />
          <span>{t('accommodations.checkInLabel')}: {assignment.checkIn}</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <CalendarDays className="h-5 w-5" />
          <span>{t('accommodations.checkOutLabel')}: {assignment.checkOut}</span>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="w-full space-y-8">
        {myAssignment && (
            <div className='space-y-4'>
                 <h2 className="text-2xl font-bold font-headline text-center">Your Room Details</h2>
                 {renderAssignmentCard(myAssignment, true)}
                 <Separator className='my-8' />
                 <h2 className="text-2xl font-bold font-headline text-center pt-4">Find Other Guests</h2>
            </div>
        )}

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder={myAssignment ? "Enter another guest's name..." : "Enter your name to find your room"}
          className="pl-10 text-base"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {searchTerm && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredAssignments.length > 0 ? (
            filteredAssignments.map((assignment) => renderAssignmentCard(assignment))
          ) : (
            <p className="text-center text-muted-foreground col-span-full">{t('accommodations.noResult')}</p>
          )}
        </div>
      )}

      {!searchTerm && !myAssignment && (
        <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
            <p>Please enter your name as provided in the invitation to see your accommodation details.</p>
        </div>
      )}
    </div>
  );
}

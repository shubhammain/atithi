
"use client";

import { useState } from 'react';
import { initialAnnouncements } from '@/lib/data';
import type { Announcement } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { PlusCircle, Send } from 'lucide-react';
import AnnouncementForm from './AnnouncementForm';

export default function ManageCommunication() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleSave = (announcement: Omit<Announcement, 'id' | 'sentAt'>) => {
    const newAnnouncement: Announcement = {
      ...announcement,
      id: `anno-${Date.now()}`,
      sentAt: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }),
    };
    setAnnouncements(prev => [newAnnouncement, ...prev]);
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-8">
       <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
            <h2 className="text-2xl font-bold font-headline">Guest Communication</h2>
            <p className="text-muted-foreground">
                Send announcements and messages to your guests.
            </p>
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Announcement
        </Button>
      </div>

      <div className="space-y-6">
        {announcements.map(announcement => (
          <Card key={announcement.id}>
            <CardHeader>
              <div className="flex justify-between items-start gap-4">
                <div>
                  <CardTitle className="font-headline">{announcement.title}</CardTitle>
                  <CardDescription>
                    Sent to: {announcement.sentTo} on {announcement.sentAt}
                  </CardDescription>
                </div>
                <Send className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{announcement.message}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
       {announcements.length === 0 && (
         <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
            <p>No announcements have been sent yet.</p>
        </div>
      )}

      {isFormOpen && (
        <AnnouncementForm
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

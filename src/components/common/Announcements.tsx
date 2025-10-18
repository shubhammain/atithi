
"use client";

import { useState, useEffect, useMemo } from 'react';
import { Bell, Mail, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
  SheetDescription,
} from '@/components/ui/sheet';
import { initialAnnouncements } from '@/lib/data';
import type { Announcement } from '@/lib/types';
import { ScrollArea } from '../ui/scroll-area';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { cn } from '@/lib/utils';

const READ_ANNOUNCEMENTS_KEY = 'vivaha_read_announcements';

export default function Announcements() {
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Load read announcement IDs from localStorage on component mount
    const storedReadIds = localStorage.getItem(READ_ANNOUNCEMENTS_KEY);
    if (storedReadIds) {
      setReadIds(new Set(JSON.parse(storedReadIds)));
    }
  }, []);

  const sortedAnnouncements = useMemo(() => {
    return [...initialAnnouncements].sort((a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime());
  }, []);

  const unreadCount = useMemo(() => {
    return sortedAnnouncements.filter(ann => !readIds.has(ann.id)).length;
  }, [sortedAnnouncements, readIds]);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open) {
      // When sheet is opened, mark all current announcements as read
      const allIds = new Set(sortedAnnouncements.map(ann => ann.id));
      setReadIds(allIds);
      localStorage.setItem(READ_ANNOUNCEMENTS_KEY, JSON.stringify(Array.from(allIds)));
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative h-9 w-9">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
            </span>
          )}
          <span className="sr-only">Toggle announcements</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col p-0">
        <SheetHeader className="p-6 pb-2">
          <SheetTitle className="font-headline text-2xl">Announcements</SheetTitle>
          <SheetDescription>
            Updates and messages from the wedding planners.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="flex-1">
           <div className="p-6 space-y-4">
            {sortedAnnouncements.map((ann) => (
                <Card key={ann.id} className={cn(!readIds.has(ann.id) && "border-primary")}>
                    <CardHeader>
                        <CardTitle className="text-base font-semibold">{ann.title}</CardTitle>
                        <CardDescription className="text-xs">{ann.sentAt}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground whitespace-pre-wrap">{ann.message}</p>
                    </CardContent>
                </Card>
            ))}
            {sortedAnnouncements.length === 0 && (
                <div className="text-center py-16 text-muted-foreground">
                    <Mail className="mx-auto h-12 w-12" />
                    <p className="mt-4">No announcements yet.</p>
                </div>
            )}
           </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

"use client";
import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { weddingEvents } from "@/lib/data";
import type { WeddingEvent } from "@/lib/types";
import { Clock, MapPin } from "lucide-react";
import { parse } from "date-fns";
import { Skeleton } from "../ui/skeleton";
import { useLanguage } from "@/context/LanguageContext";

type EventWithDate = WeddingEvent & { startDateTime: Date };

export default function NextEvent() {
  const [nextEvent, setNextEvent] = useState<EventWithDate | null | undefined>(
    undefined
  );
  const { t } = useLanguage();

  useEffect(() => {
    const now = new Date();

    const upcomingEvents = weddingEvents
      .map((event) => ({
        ...event,
        startDateTime: parse(
          `${event.date} ${event.time}`,
          "MMMM d, yyyy h:mm a",
          new Date()
        ),
      }))
      .filter((event) => event.startDateTime > now)
      .sort((a, b) => a.startDateTime.getTime() - b.startDateTime.getTime());

    setNextEvent(upcomingEvents[0] || null);
  }, []);

  if (nextEvent === undefined) {
    return (
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-headline font-bold text-center mb-8">
          {t('nextEvent.whatsNext')}
        </h2>
        <Card className="shadow-lg">
          <CardHeader>
            <Skeleton className="h-4 w-1/3 mb-2" />
            <Skeleton className="h-8 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-4 text-lg">
            <div className="flex items-center gap-3">
              <Skeleton className="h-5 w-5 rounded-full" />
              <Skeleton className="h-5 w-2/3" />
            </div>
            <div className="flex items-center gap-3">
              <Skeleton className="h-5 w-5 rounded-full" />
              <Skeleton className="h-5 w-1/2" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-headline font-bold text-center mb-8">
        {t('nextEvent.whatsNext')}
      </h2>
      {nextEvent ? (
        <Card className="shadow-lg bg-card border-2 border-accent">
          <CardHeader className="p-4">
            <CardDescription className="text-sm">{t('nextEvent.nextEventIs')}</CardDescription>
            <CardTitle className="font-headline text-2xl">
              {nextEvent.name}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-base p-4 pt-0">
            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-primary" />
              <span>
                {nextEvent.date} at {nextEvent.time}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-primary" />
              <span>{nextEvent.venue}</span>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-3xl">
              {t('nextEvent.partyOver')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              {t('nextEvent.thankYou')}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

"use client";

import { useState } from 'react';
import { weddingEvents } from "@/lib/data";
import EventCard from "./EventCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import { useLanguage } from '@/context/LanguageContext';
import type { WeddingEvent } from '@/lib/types';
import translations from '@/lib/translations';

const getUniqueDates = () => {
  const dates = weddingEvents.map(event => event.date);
  return [...new Set(dates)];
};

export default function ScheduleTimeline() {
  const uniqueDates = getUniqueDates();
  const [selectedDay, setSelectedDay] = useState(uniqueDates[0]);
  const { language } = useLanguage();

  const getTranslatedEvents = (lang: 'en' | 'hi' | 'mr'): WeddingEvent[] => {
    return weddingEvents.map(event => {
      const translatedEvent = translations[lang].schedule.events[event.id];
      return {
        ...event,
        name: translatedEvent.name,
        description: translatedEvent.description,
        dressCode: translatedEvent.dressCode,
      };
    });
  };

  const translatedEvents = getTranslatedEvents(language);

  return (
    <Tabs value={selectedDay} onValueChange={setSelectedDay} className="w-full">
      <TabsList className="grid w-full grid-cols-3 mb-8 max-w-md mx-auto">
        {uniqueDates.map(date => (
          <TabsTrigger key={date} value={date}>
            {format(new Date(date), "MMM d")}
          </TabsTrigger>
        ))}
      </TabsList>
      
      {uniqueDates.map(date => (
        <TabsContent key={date} value={date}>
            <div className="relative md:pl-8">
              {/* The timeline line */}
              <div
                className="absolute left-4 top-0 h-full w-0.5 bg-border -translate-x-1/2"
                aria-hidden="true"
              ></div>

              <div className="space-y-12">
                {translatedEvents
                  .filter(event => event.date === date)
                  .map((event) => (
                  <div key={event.id} className="relative">
                    {/* Dot on the timeline */}
                    <div
                      className="absolute top-5 -left-4 w-4 h-4 bg-primary rounded-full -translate-x-1/2 border-4 border-background"
                      aria-hidden="true"
                    ></div>
                    <EventCard event={event} />
                  </div>
                ))}
              </div>
            </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

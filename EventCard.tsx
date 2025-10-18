
"use client";

import type { WeddingEvent } from "@/lib/types";
import {
  Card,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Shirt,
  UtensilsCrossed,
  BellRing,
  ChevronDown,
  Clock,
} from "lucide-react";
import Link from "next/link";
import MenuTag from "@/components/ui/MenuTag";
import ShowMyLook from "@/components/dress-code/ShowMyLook";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export default function EventCard({ event }: { event: WeddingEvent }) {
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleSetReminder = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    toast({
      title: t('schedule.toast.reminderSet.title'),
      description: t('schedule.toast.reminderSet.description', { eventName: event.name }),
    });
  };

  const hasDressCode = event.dressCode && event.dressCode.trim() !== '';
  const hasMenu = event.menu && event.menu.length > 0;
  const isExpandable = hasDressCode || hasMenu;

  return (
    <Card className="shadow-md hover:shadow-xl transition-shadow duration-300 bg-card">
      <Accordion type="single" collapsible className="w-full" disabled={!isExpandable}>
        <AccordionItem value="details" className="border-b-0 relative group">
          <div className="p-6 pb-10 space-y-3">
             <Button
                onClick={handleSetReminder}
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-20"
                >
                <BellRing className="h-5 w-5" />
            </Button>
            
            <h3 className="font-headline text-3xl pr-10">
                {event.name}
            </h3>

            <div className="space-y-2 text-muted-foreground">
                <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>
                        {event.date} at {event.time}
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-primary" />
                    <Link
                        href={event.venueLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {event.venue}
                    </Link>
                </div>
            </div>
            
            {event.description && event.description.trim() !== '' && (
                <p className="text-muted-foreground pt-2">{event.description}</p>
            )}
          </div>
          
          {isExpandable && (
            <AccordionContent>
                <div className="px-6 pb-6 pt-6 space-y-6">
                {hasDressCode && (
                    <div>
                        <h4 className="font-headline text-lg font-bold flex items-center gap-3 mb-2"><Shirt /> {t('schedule.dressCode')}</h4>
                        <div className="p-4 rounded-md bg-secondary/50">
                            <p className="font-semibold text-base mb-4">{event.dressCode}</p>
                            <ShowMyLook />
                        </div>
                    </div>
                )}
                {hasMenu && (
                    <div>
                        <h4 className="font-headline text-lg font-bold flex items-center gap-3 mb-2"><UtensilsCrossed /> {t('schedule.menuPreview')}</h4>
                        <div className="space-y-3">
                            {event.menu.map((item) => (
                                <div key={item.name} className="p-3 bg-secondary/50 rounded-md">
                                    <div className="flex justify-between items-start">
                                        <p className="font-semibold">{item.name}</p>
                                        <div className="flex gap-2 flex-shrink-0 ml-2">
                                        {item.tags.map((tag) => (
                                            <MenuTag key={tag} tag={tag} />
                                        ))}
                                        </div>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                </div>
            </AccordionContent>
          )}

          {isExpandable && (
            <AccordionTrigger asChild>
                <div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-10"
                >
                    <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground shadow-md">
                         <ChevronDown className="h-5 w-5 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                    </div>
                </div>
            </AccordionTrigger>
          )}
        </AccordionItem>
      </Accordion>
    </Card>
  );
}

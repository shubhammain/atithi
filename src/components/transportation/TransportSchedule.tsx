
"use client";

import { useState } from 'react';
import { initialTransportDetails } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Bus, Clock, Phone, Pin, Armchair, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from '@/hooks/use-toast';
import { requestSeat } from '@/ai/flows/request-seat';
import type { SeatRequestInput } from '@/ai/schemas/request-seat-schemas';
import { useLanguage } from '@/context/LanguageContext';
import { Separator } from '../ui/separator';

export default function TransportSchedule() {
  const [transportDetails, setTransportDetails] = useState(initialTransportDetails);
  const [isBlocking, setIsBlocking] = useState<string | null>(null);
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleBlockSeat = async (detailId: string) => {
    setIsBlocking(detailId);
    try {
      const guestName = localStorage.getItem('vivahaGuestName') || t('transportation.unknownGuest');
      const input: SeatRequestInput = { guestName, transportId: detailId };
      const result = await requestSeat(input);

      if (result.success) {
        setTransportDetails(prevDetails => 
            prevDetails.map(d => 
                d.id === detailId 
                ? { ...d, seatsAvailable: Math.max(0, d.seatsAvailable -1) } 
                : d
            )
        );
        toast({
          title: t('transportation.toast.success.title'),
          description: t('transportation.toast.success.description'),
        });
      } else {
         toast({
          variant: "destructive",
          title: t('transportation.toast.failed.title'),
          description: result.message,
        });
      }
    } catch (error) {
       toast({
        variant: "destructive",
        title: t('transportation.toast.error.title'),
        description: t('transportation.toast.error.description'),
      });
    } finally {
        setIsBlocking(null);
    }
  };

  return (
    <Accordion type="single" collapsible className="w-full space-y-4">
    {transportDetails.map(detail => (
        <AccordionItem value={detail.id} key={detail.id} asChild>
             <Card className="bg-card shadow-md hover:shadow-lg transition-shadow duration-300">
                <AccordionTrigger className="hover:no-underline p-0 w-full text-left">
                    <CardHeader className="w-full">
                        <div className="flex justify-between items-start gap-4">
                            <div className='flex-1 min-w-0'>
                                <CardTitle className="flex items-center gap-3 font-headline">
                                <Bus className="text-primary flex-shrink-0" />
                                <span className='truncate'>{detail.vehicleType}</span>
                                </CardTitle>
                                <CardDescription className='truncate mt-1'>
                                    {t('transportation.fromTo', { from: detail.pickupLocation, to: detail.dropoffLocation })}
                                </CardDescription>
                            </div>
                            <div className="text-right flex-shrink-0 ml-2">
                                <div className="flex items-center justify-end gap-2 text-primary font-bold text-lg">
                                    <Armchair />
                                    <span>{detail.seatsAvailable} / {detail.totalSeats}</span>
                                </div>
                                <p className="text-xs text-muted-foreground">{t('transportation.seatsAvailable')}</p>
                            </div>
                        </div>
                    </CardHeader>
                </AccordionTrigger>
                <AccordionContent>
                    <CardContent className="space-y-4">
                         <Separator />
                         <div className="flex items-center gap-3 text-sm">
                            <Pin className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                            <span>{t('transportation.durationLabel')}: <span className="font-bold">{detail.estimatedDuration}</span></span>
                        </div>
                        <div className="flex items-start gap-3 text-sm">
                            <Clock className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                            <div>
                                <h4 className="font-semibold mb-1">{t('transportation.scheduleTitle')}</h4>
                                <ul className="space-y-1 text-muted-foreground">
                                    {detail.schedule.map(s => (
                                        <li key={s.time}>
                                        <span className="font-bold text-foreground">{s.time}:</span> {s.note}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 text-sm">
                            <Phone className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="font-semibold">{t('transportation.contactLabel')}:</p>
                                <p className="text-muted-foreground">{detail.contact.name} - {detail.contact.phone}</p>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button className="w-full" disabled={isBlocking !== null || detail.seatsAvailable === 0}>
                            {isBlocking === detail.id ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : null}
                            {detail.seatsAvailable > 0 ? t('transportation.blockSeatButton') : t('transportation.noSeatsButton')}
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>{t('transportation.dialog.title')}</AlertDialogTitle>
                            <AlertDialogDescription>
                                {t('transportation.dialog.description')}
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>{t('common.cancel')}</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleBlockSeat(detail.id)}>
                                {t('transportation.dialog.confirm')}
                            </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                        </AlertDialog>
                    </CardFooter>
                </AccordionContent>
            </Card>
        </AccordionItem>
    ))}
  </Accordion>
  );
}

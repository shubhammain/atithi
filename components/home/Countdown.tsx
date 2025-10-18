
"use client";

import { useState, useEffect } from 'react';
import { parse } from 'date-fns';
import { weddingEvents } from '@/lib/data';
import { useLanguage } from '@/context/LanguageContext';

type TimeLeft = {
  days?: number;
  hours?: number;
  minutes?: number;
  seconds?: number;
};

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({});
  const [isClient, setIsClient] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const calculateTimeLeft = () => {
      const firstEvent = weddingEvents[0];
      const weddingDate = parse(`${firstEvent.date} ${firstEvent.time}`, 'MMMM d, yyyy h:mm a', new Date());
      const difference = +weddingDate - +new Date();
      
      let newTimeLeft: TimeLeft = {};

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return newTimeLeft;
    };
    
    // Set initial time left
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [isClient, t]);

  const timerComponents: JSX.Element[] = [];

  if (isClient && Object.keys(timeLeft).length > 0) {
    (Object.keys(timeLeft) as Array<keyof TimeLeft>).forEach((interval) => {
      const value = timeLeft[interval];
      if (value === undefined) return;

      timerComponents.push(
        <div key={interval} className="flex flex-col items-center justify-center bg-secondary/50 rounded-lg p-4 min-w-20 shadow-sm">
          <span className="text-4xl md:text-5xl font-bold font-headline tracking-tighter text-primary">
            {value.toString().padStart(2, '0')}
          </span>
          <span className="text-xs md:text-sm text-muted-foreground uppercase tracking-widest">
            {t(`countdown.${interval}`)}
          </span>
        </div>
      );
    });
  }


  return (
    <div className="text-center">
        <h2 className="text-3xl font-headline font-bold mb-8">{t('countdown.title')}</h2>
        <div className="flex justify-center gap-2 md:gap-4 min-h-[96px] items-center">
        {isClient && timerComponents.length ? timerComponents : (isClient ? <span className="text-lg font-semibold">{t('countdown.celebrationStarted')}</span> : null)}
        </div>
    </div>
  );
}

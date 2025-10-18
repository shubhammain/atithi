"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';
import { MainLogo } from './MainLogo';

export default function Splash() {
    const [isLoading, setIsLoading] = useState(true);
    const [isClient, setIsClient] = useState(false);
    const { t } = useLanguage();

    useEffect(() => {
        setIsClient(true);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500); 

        return () => clearTimeout(timer);
    }, []);

    if (!isClient) {
        return null;
    }

    return (
        <div className={cn(
            "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-500",
            isLoading ? "opacity-100" : "opacity-0 pointer-events-none"
        )}>
            <div className="relative flex items-center justify-center">
                 <div className="absolute h-48 w-48 bg-primary/10 rounded-full animate-pulse" />
                 <div className="absolute h-32 w-32 bg-primary/20 rounded-full animate-pulse [animation-delay:0.5s]" />
                <MainLogo className="h-24 w-24 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter mt-4 animate-fade-in-up">
                {t('header.title')}
            </h1>
        </div>
    );
}

// Add custom animations to tailwind.config.ts if they don't exist
// keyframes: {
//   'fade-in-up': {
//     '0%': { opacity: '0', transform: 'translateY(20px)' },
//     '100%': { opacity: '1', transform: 'translateY(0)' },
//   },
// },
// animation: {
//   'fade-in-up': 'fade-in-up 1s ease-out forwards',
// },

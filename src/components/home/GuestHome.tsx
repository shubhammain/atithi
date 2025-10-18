
"use client";

import Countdown from "@/components/home/Countdown";
import NextEvent from "@/components/home/NextEvent";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/context/LanguageContext";
import { LogOut, MapPin, Heart, User } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import OurStoryGallery from "./OurStoryGallery";
import { useEffect, useState } from "react";
import { Card, CardContent } from "../ui/card";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { MainLogo } from "../common/MainLogo";
import LanguageSwitcher from "../common/LanguageSwitcher";

export default function GuestHome() {
  const { t } = useLanguage();
  const [guestName, setGuestName] = useState('');
  const { logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const name = localStorage.getItem('vivahaGuestName');
    if (name) {
      setGuestName(name);
    }
  }, []);

  const handleLogout = () => {
      logout();
      router.push('/');
  };


  return (
    <div className="flex flex-col">
      <main className="flex-1">
        <section className="w-full py-6 md:py-12 bg-secondary/30">
          <div className="container px-4 md:px-6">
            <div className="text-center">
                <h1 className="text-3xl md:text-5xl font-headline font-bold tracking-tighter text-foreground">
                {t('home.welcome')}
                </h1>
                <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-xl">
                {t('home.guestWelcome', { name: guestName })}
                </p>
            </div>
          </div>
        </section>

        <section className="w-full py-16 md:py-20 space-y-16 md:space-y-20">
            <div className="container">
                <Countdown />
            </div>

            <div className="container">
                <Separator />
            </div>

            <div className="container">
                <NextEvent />
            </div>

            <div className="container">
                <Separator />
            </div>

            <div className="container max-w-5xl mx-auto space-y-8">
                <div className="space-y-4 text-center">
                    <h2 className="text-3xl font-headline font-bold flex items-center justify-center gap-3"><Heart className="text-primary"/>{t('home.ourStory.title')}</h2>
                    <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
                        {t('home.ourStory.description')}
                    </p>
                </div>
                <OurStoryGallery />
            </div>
            
            <div className="container">
                <Separator />
            </div>

            <div className="container max-w-4xl mx-auto">
                 <div className="space-y-4 text-center">
                    <h2 className="text-3xl font-headline font-bold flex items-center justify-center gap-3"><MapPin className="text-primary"/>{t('home.venue.title')}</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6">
                        {t('home.venue.description')}
                    </p>
                    <Button asChild size="lg">
                        <Link href="https://maps.app.goo.gl/rYhZpw2y9z4q8A4C6" target="_blank">
                            {t('home.venue.getDirections')}
                        </Link>
                    </Button>
                </div>
            </div>

        </section>
      </main>
    </div>
  );
}

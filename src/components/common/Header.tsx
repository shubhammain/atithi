
"use client";

import Link from "next/link";
import { LogOut, User } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { Button } from "../ui/button";
import { useRouter, usePathname } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEffect, useState } from "react";
import { plannerUsers } from "@/lib/data";
import { MainLogo } from "./MainLogo";
import Announcements from "./Announcements";

function HeaderContent() {
    const { t } = useLanguage();
    const { isAuthenticated, isPlannerAuthenticated, plannerId, logout } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    const [guestName, setGuestName] = useState('');
    const [guestPhoto, setGuestPhoto] = useState('');
    const [plannerName, setPlannerName] = useState('');
    const [plannerAvatar, setPlannerAvatar] = useState('');
    const [plannerEmail, setPlannerEmail] = useState('');

    useEffect(() => {
        if (isAuthenticated && !isPlannerAuthenticated) {
            const name = localStorage.getItem('vivahaGuestName');
            const photo = localStorage.getItem('vivahaGuestPhoto');
            if(name) setGuestName(name);
            if(photo) setGuestPhoto(photo);
        } else if (isPlannerAuthenticated) {
            const planner = plannerUsers.find(p => p.id === plannerId);
            if (planner) {
                setPlannerName(planner.name);
                setPlannerAvatar(planner.avatarUrl);
                setPlannerEmail(planner.email);
            }
        }
    }, [pathname, isAuthenticated, isPlannerAuthenticated, plannerId]);


    const handleLogout = () => {
      logout();
      router.push('/');
    };
    
    const getAvatarContent = () => {
      if (isPlannerAuthenticated) {
        return {
          src: plannerAvatar,
          alt: plannerName,
          fallback: plannerName ? plannerName.charAt(0).toUpperCase() : "P",
          name: plannerName,
          email: plannerEmail,
        };
      }
      return {
        src: guestPhoto || "https://picsum.photos/seed/guest-avatar/40/40",
        alt: guestName,
        fallback: guestName ? guestName.charAt(0).toUpperCase() : "G",
        name: guestName,
        email: "Guest"
      };
    };

    const avatarContent = getAvatarContent();

    // Guest view header is simpler
    if (isAuthenticated && !isPlannerAuthenticated) {
        return (
            <header className="sticky top-0 z-30 w-full bg-secondary h-14 border-t md:border-t-0">
                <div className="container flex h-full max-w-screen-2xl items-center">
                     {/* Desktop: Left-aligned logo */}
                     <div className="hidden md:flex justify-start flex-1">
                        <Link href="/">
                            <MainLogo className="h-8 w-auto text-secondary-foreground" />
                        </Link>
                     </div>

                    {/* Mobile: Centered Logo */}
                     <div className="flex md:hidden justify-center items-center flex-1">
                         <Link href="/" className="inline-block">
                            <MainLogo className="h-8 w-auto text-secondary-foreground" />
                        </Link>
                     </div>
                     
                    <div className="flex justify-end items-center gap-1">
                        <Announcements />
                        <LanguageSwitcher />
                        <Button variant="ghost" size="icon" className="h-9 w-9 md:hidden" onClick={handleLogout}>
                            <LogOut className="h-5 w-5"/>
                        </Button>
                    </div>
                </div>
            </header>
        )
    }

    // Unauthenticated and Planner view header
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
                <div className="flex items-center gap-2">
                  <Link href="/" className="flex items-center gap-2">
                    <MainLogo className="h-8 w-auto text-primary" />
                  </Link>
                </div>
                <div className="flex items-center gap-2">
                  <LanguageSwitcher />
                  {isAuthenticated && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={avatarContent.src} alt={avatarContent.alt} />
                            <AvatarFallback>{avatarContent.fallback}</AvatarFallback>
                          </Avatar>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-56" align="end" forceMount>
                        <DropdownMenuLabel className="font-normal">
                          <div className="flex flex-col space-y-1">
                            <p className="text-sm font-medium leading-none">{avatarContent.name}</p>
                            <p className="text-xs leading-none text-muted-foreground">
                              {avatarContent.email}
                            </p>
                          </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <User className="mr-2 h-4 w-4" />
                          <span>Profile</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleLogout}>
                           <LogOut className="mr-2 h-4 w-4" />
                          <span>Log out</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>
            </div>
        </header>
    );
}


export default function Header() {
  return <HeaderContent />
}

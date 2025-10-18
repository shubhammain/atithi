
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, CalendarDays, Image as ImageIcon, BedDouble, Bus, Heart, Settings, LogOut } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";

const navItems = [
  { href: "/", labelKey: "nav.home", icon: Home },
  { href: "/schedule", labelKey: "nav.schedule", icon: CalendarDays },
  { href: "/gallery", labelKey: "nav.gallery", icon: ImageIcon },
  { href: "/accomodations", labelKey: "nav.accommodations", icon: BedDouble },
  { href: "/transportation", labelKey: "nav.transport", icon: Bus },
];

export default function GuestSidebar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [guestName, setGuestName] = useState('');
  const [guestPhoto, setGuestPhoto] = useState('');
  const { logout } = useAuth();
  const router = useRouter();
   
  useEffect(() => {
    // This runs on the client, so localStorage is available.
    const name = localStorage.getItem('vivahaGuestName');
    const photo = localStorage.getItem('vivahaGuestPhoto');
    if(name) setGuestName(name);
    if(photo) setGuestPhoto(photo);
  }, [pathname]); // Rerun on navigation

  const handleLogout = () => {
      logout();
      router.push('/');
  }

  return (
      <aside className="hidden md:flex flex-col w-64 bg-background h-screen sticky top-0">
          <div className="h-14 p-4 border-b flex items-center">
             <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={guestPhoto || `https://api.dicebear.com/7.x/pixel-art/svg?seed=${guestName}&backgroundColor=transparent`} alt={guestName} />
                  <AvatarFallback>{guestName ? guestName.charAt(0).toUpperCase() : 'G'}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col overflow-hidden">
                  <span className="font-semibold truncate">{guestName}</span>
                  <span className="text-xs text-muted-foreground">Wedding Guest</span>
                </div>
              </div>
          </div>
          <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const isActive = (pathname === "/" && item.href === "/") || (pathname.startsWith(item.href) && item.href !== "/");
                return (
                  <Link 
                    key={item.href}
                    href={item.href}
                    className={cn(
                        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                        isActive ? "bg-accent text-accent-foreground" : "text-foreground"
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    {t(item.labelKey)}
                  </Link>
                );
              })}
              <Separator className="my-2"/>
               <Link 
                  href="/settings"
                  className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                      pathname === "/settings" ? "bg-accent text-accent-foreground" : "text-foreground"
                  )}
                >
                  <Settings className="h-5 w-5" />
                  {t('nav.settings')}
                </Link>
          </nav>

          <div className="p-2 border-t mt-auto">
            <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
                <LogOut className="mr-2 h-5 w-5" /> {t('nav.logout')}
            </Button>
          </div>
      </aside>
  );
}

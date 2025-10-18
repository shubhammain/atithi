
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, CalendarDays, Image as ImageIcon, BedDouble, Bus, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { href: "/", labelKey: "nav.home", icon: Home },
  { href: "/schedule", labelKey: "nav.schedule", icon: CalendarDays },
  { href: "/gallery", labelKey: "nav.gallery", icon: ImageIcon },
  { href: "/accomodations", labelKey: "nav.accommodations", icon: BedDouble },
  { href: "/transportation", labelKey: "nav.transport", icon: Bus },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { isAuthenticated, isPlannerAuthenticated } = useAuth();
  
  const guestPages = ['/', '/schedule', '/gallery', '/accomodations', '/transportation', '/settings'];
  const showNav = isAuthenticated && !isPlannerAuthenticated && guestPages.includes(pathname);


  if (!showNav) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
      <nav className="container flex h-16 max-w-screen-2xl items-center justify-around">
        {navItems.map((item) => {
          const isActive = (pathname === "/" && item.href === "/") || (pathname.startsWith(item.href) && item.href !== "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 transition-colors text-muted-foreground hover:text-primary w-14",
                isActive && "text-primary"
              )}
            >
              <item.icon className="h-6 w-6" />
              <span className="text-xs font-medium">{t(item.labelKey)}</span>
            </Link>
          );
        })}
         <Link
            href="/settings"
            className={cn(
                "flex flex-col items-center justify-center gap-1 transition-colors text-muted-foreground hover:text-primary w-14",
                pathname.startsWith('/settings') && "text-primary"
            )}
            >
            <Settings className="h-6 w-6" />
            <span className="text-xs font-medium">{t('nav.settings')}</span>
        </Link>
      </nav>
    </div>
  );
}

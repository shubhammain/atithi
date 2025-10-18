
"use client";

import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";
import GuestSidebar from "./GuestSidebar";
import BottomNav from "./BottomNav";
import Header from "./Header";
import AICompanion from "../ai/AICompanion";
import { cn } from "@/lib/utils";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, isPlannerAuthenticated } = useAuth();
    const pathname = usePathname();

    const guestPages = ['/schedule', '/gallery', '/accomodations', '/transportation', '/settings'];
    const isGuestView = isAuthenticated && !isPlannerAuthenticated && (guestPages.includes(pathname) || pathname === '/');

    // Pages that should have no header or side navigation
    const noNavPages = ['/guest-login', '/business-login', '/business-signup', '/pricing'];
    if (!isAuthenticated && (pathname === '/' || noNavPages.includes(pathname))) {
        return <>{children}</>;
    }
    
    // Show header for all guest pages.
    const showHeader = isGuestView;


    if (isGuestView) {
        return (
            <div className="flex h-dvh bg-background">
                <GuestSidebar />
                <div className="flex flex-1 flex-col overflow-hidden md:border-l md:border-t border-border">
                    {showHeader && <Header />}
                    <main className="flex-1 overflow-y-auto pb-20 md:pb-0">{children}</main>
                    <AICompanion />
                    <BottomNav />
                </div>
            </div>
        );
    }
    
    // Planner view and other pages
    return (
        <div className="relative flex flex-col min-h-dvh">
            <Header />
            <main className="flex-1">{children}</main>
            {isAuthenticated && !isPlannerAuthenticated && <AICompanion />}
        </div>
    );
}

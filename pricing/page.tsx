
"use client";

import PricingCard from "@/components/pricing/PricingCard";
import { useLanguage } from "@/context/LanguageContext";
import type { PricingTier } from "@/lib/types";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PricingPage() {
    const { t } = useLanguage();

    const individualTiers: PricingTier[] = [
        {
            name: "The Intimate Affair",
            price: "13,999",
            priceSuffix: "per wedding",
            description: "Perfect for smaller, more personal celebrations.",
            features: [
                "Up to 300 guests",
                "Full access to all planner tools",
                "Guest list management",
                "Schedule coordination",
                "Accommodation & Transport management",
                "24/7 email support",
            ],
            isFeatured: false,
        },
        {
            name: "The Grand Celebration",
            price: "20,000",
            priceSuffix: "per wedding",
            description: "For when you're pulling out all the stops.",
            features: [
                "500+ guests",
                "Full access to all planner tools",
                "Dedicated onboarding specialist",
                "Priority support",
                "Advanced analytics (coming soon)",
            ],
            isFeatured: true,
        },
    ];

    const businessTiers: PricingTier[] = [
        {
            name: "The Agency",
            price: "50,000",
            priceSuffix: "per year",
            description: "Manage all your clients from a single, powerful dashboard.",
            features: [
                "Up to 10 weddings per year",
                "Up to 300 guests per wedding",
                "Team member access (up to 5 planners)",
                "White-labeling options",
                "Dedicated account manager",
                "API access (coming soon)",
            ],
            isFeatured: false,
        },
    ];

    return (
        <div className="container relative flex flex-col items-center py-12 px-4 md:px-6">
             <Button asChild variant="ghost" size="icon" className="absolute top-8 left-4 md:left-8">
                <Link href="/">
                    <ArrowLeft />
                    <span className="sr-only">Back</span>
                </Link>
            </Button>
            <div className="text-center mb-12 max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-headline font-bold">Find the Perfect Plan</h1>
                <p className="mt-4 text-muted-foreground md:text-lg">
                    Whether you're planning your own dream wedding or managing multiple events for clients, we have a plan that fits your needs.
                </p>
            </div>

            <section className="mb-16 w-full">
                 <h2 className="text-3xl font-headline font-bold text-center mb-8">For Individuals & Couples</h2>
                 <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {individualTiers.map(tier => <PricingCard key={tier.name} tier={tier} />)}
                 </div>
            </section>

             <section className="w-full">
                 <h2 className="text-3xl font-headline font-bold text-center mb-8">For Event Management Companies</h2>
                 <div className="grid md:grid-cols-1 gap-8 max-w-2xl mx-auto">
                    {businessTiers.map(tier => <PricingCard key={tier.name} tier={tier} />)}
                 </div>
            </section>

        </div>
    );
}

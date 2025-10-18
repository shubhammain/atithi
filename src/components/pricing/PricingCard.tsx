
"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import type { PricingTier } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

export default function PricingCard({ tier }: { tier: PricingTier }) {
    const router = useRouter();

    const handleGetStarted = () => {
        // Redirect to the signup page on the homepage
        router.push('/?view=planner-signup');
    };
    
    return (
        <Card className={cn(
            "flex flex-col", 
            tier.isFeatured && "border-primary border-2 shadow-lg"
        )}>
            {tier.isFeatured && (
                <div className="bg-primary text-primary-foreground text-center py-1 text-sm font-bold rounded-t-lg -mt-px">
                    Most Popular
                </div>
            )}
            <CardHeader>
                <CardTitle className="font-headline text-2xl">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-6">
                <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">₹{tier.price}</span>
                    <span className="text-muted-foreground">/ {tier.priceSuffix}</span>
                </div>
                <ul className="space-y-3 text-sm">
                    {tier.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-primary" />
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
            <CardFooter>
                <Button onClick={handleGetStarted} className="w-full" variant={tier.isFeatured ? "default" : "secondary"}>
                    Get Started
                </Button>
            </CardFooter>
        </Card>
    );
}

    
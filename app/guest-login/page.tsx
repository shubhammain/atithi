
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { initialGuests } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import translations from "@/lib/translations";

export default function GuestLoginPage() {
    const { t, language } = useLanguage();
    const router = useRouter();
    const { login } = useAuth();
    const [weddingCode, setWeddingCode] = useState('');
    const { toast } = useToast();

    const handleLogin = () => {
        // Find the guest by the unique code
        const guest = initialGuests.find(g => g.uniqueCode.toUpperCase() === weddingCode.trim().toUpperCase());

        if (guest) {
            login('guest', guest.id);
            router.push('/');
        } else {
            toast({
                variant: 'destructive',
                title: 'Invalid Code',
                description: 'The wedding code you entered is not valid. Please check and try again.',
            });
        }
    };

    const getPlaceholder = () => {
        return translations[language].auth.codePlaceholderWithExample;
    }

    return (
        <div className="container flex items-center justify-center min-h-[70vh] py-12">
            <Card className="w-full max-w-md relative">
                <Button asChild variant="ghost" size="icon" className="absolute top-4 left-4">
                    <Link href="/">
                        <ArrowLeft />
                        <span className="sr-only">Back</span>
                    </Link>
                </Button>
                <CardHeader className="text-center pt-16">
                    <CardTitle className="text-3xl font-headline">{t('home.guest.title')}</CardTitle>
                    <CardDescription>{t('auth.description')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="space-y-2">
                        <Input 
                            id="wedding-code" 
                            placeholder={getPlaceholder()}
                            value={weddingCode}
                            onChange={(e) => setWeddingCode(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                        />
                    </div>
                    <Button onClick={handleLogin} className="w-full" size="lg">
                        {t('home.guest.button')} <ArrowRight className="ml-2" />
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}

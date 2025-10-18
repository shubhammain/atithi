"use client";

import { useLanguage } from "@/context/LanguageContext";
import ProfileForm from "@/components/settings/ProfileForm";

export default function SettingsPage() {
    const { t } = useLanguage();
    return (
        <div className="container py-12 px-4 md:px-6">
            <div className="text-center mb-12 max-w-2xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-headline font-bold">{t('settings.title')}</h1>
                <p className="mt-4 text-muted-foreground md:text-lg">{t('settings.description')}</p>
            </div>

            <ProfileForm />
        </div>
    );
}

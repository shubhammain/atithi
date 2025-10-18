
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import GuestHome from "@/components/home/GuestHome";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { useRouter, useSearchParams } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { initialGuests, plannerUsers } from "@/lib/data";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { MainLogo } from "@/components/common/MainLogo";

type AuthView = 'guest-login' | 'planner-login' | 'planner-signup';

export default function Home() {
  const { t } = useLanguage();
  const { isAuthenticated, isPlannerAuthenticated, login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const [view, setView] = useState<AuthView>('guest-login');
  const [isLoading, setIsLoading] = useState(false);

  // Guest state
  const [weddingCode, setWeddingCode] = useState("");

  // Planner login state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Planner signup state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  useEffect(() => {
    const viewParam = searchParams.get('view');
    if (viewParam === 'planner-signup') {
      setView('planner-signup');
    }
  }, [searchParams]);

  const handleGuestLogin = () => {
    const guest = initialGuests.find(
      (g) => g.uniqueCode.toUpperCase() === weddingCode.trim().toUpperCase()
    );

    if (guest) {
      login("guest", guest.id);
      router.push("/");
    } else {
      toast({
        variant: "destructive",
        title: "Invalid Code",
        description:
          "The wedding code you entered is not valid. Please check and try again.",
      });
    }
  };

  const handlePlannerLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      const user = plannerUsers.find(
        (u) => u.email === email && u.password === password
      );
      if (user) {
        login("planner", user.id, user.department);
        router.push("/dashboard");
      } else {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: "Invalid email or password. Please try again.",
        });
      }
      setIsLoading(false);
    }, 500);
  };
  
  const handlePlannerSignUp = () => {
    // In a real app, you'd handle account creation here.
    // For the prototype, we'll just log the user in and redirect.
    login('planner', 'planner-1', 'Admin'); // Mock login as main admin for demo
    router.push('/dashboard');
  };

  const handleSubmit = () => {
    if (view === 'guest-login') {
      handleGuestLogin();
    } else if (view === 'planner-login') {
      handlePlannerLogin();
    } else {
      handlePlannerSignUp();
    }
  };

  if (isAuthenticated && !isPlannerAuthenticated) {
    return <GuestHome />;
  }
  
  const handleViewChange = (newView: 'guest-login' | 'planner-login') => {
      if (newView === 'planner-login') {
          setView('planner-login');
      } else {
          setView('guest-login');
      }
  }

  const renderContent = () => {
      switch(view) {
          case 'guest-login':
            return (
                 <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{t('home.guest.description')}</p>
                    <div className="flex gap-2">
                        <Input
                            id="wedding-code"
                            placeholder={t('auth.codePlaceholder')}
                            value={weddingCode}
                            onChange={(e) => setWeddingCode(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                            className="h-12 text-base"
                        />
                        <Button onClick={handleSubmit} size="icon" className="h-12 w-12 shrink-0">
                            <ArrowRight />
                        </Button>
                    </div>
                </div>
            );
        case 'planner-login':
            return (
                 <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">{t('home.planner.description')}</p>
                    <Input
                        id="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-12 text-base"
                    />
                    <Input
                        id="password"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                        className="h-12 text-base"
                    />
                    <Button onClick={handleSubmit} className="w-full h-12 text-base" disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 animate-spin" />}
                        {t('home.planner.button')} <ArrowRight className="ml-2" />
                    </Button>
                </div>
            );
        case 'planner-signup':
             return (
                 <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">Join Vivaha and start managing your wedding events seamlessly.</p>
                     <div className="space-y-2">
                        <Label htmlFor="signup-name">Full Name</Label>
                        <Input id="signup-name" value={signupName} onChange={(e) => setSignupName(e.target.value)} required />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="signup-email">Email Address</Label>
                        <Input id="signup-email" type="email" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="signup-password">Password</Label>
                        <Input id="signup-password" type="password" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} required />
                    </div>
                    <Button onClick={handlePlannerSignUp} className="w-full h-12 text-base">
                        Create Account <ArrowRight className="ml-2" />
                    </Button>
                </div>
             );
      }
  }
  
  const renderFooter = () => {
    if (view === 'guest-login') return null;

    if (view === 'planner-login') {
        return (
            <CardFooter className="flex-col items-stretch gap-4 p-8 pt-4">
                <div className="relative">
                    <Separator />
                    <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-card px-2 text-muted-foreground text-sm">OR</span>
                </div>
                <div className="text-center">
                    <p className="text-sm text-muted-foreground">New to Vivaha? Create an account.</p>
                     <Button asChild variant="link" onClick={() => setView('planner-signup')}>
                        <button type="button">Sign Up</button>
                    </Button>
                </div>
                <Button asChild variant="outline">
                    <Link href="/pricing">See Plans & Pricing</Link>
                </Button>
            </CardFooter>
        )
    }

    if (view === 'planner-signup') {
         return (
            <CardFooter className="flex-col items-stretch gap-4 p-8 pt-4">
                <div className="relative">
                    <Separator />
                    <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-card px-2 text-muted-foreground text-sm">OR</span>
                </div>
                <div className="text-center">
                    <p className="text-sm text-muted-foreground">Already have an account?</p>
                     <Button asChild variant="link" onClick={() => setView('planner-login')}>
                        <button type="button">Log In</button>
                    </Button>
                </div>
                 <Button asChild variant="outline">
                    <Link href="/pricing">See Plans & Pricing</Link>
                </Button>
            </CardFooter>
        )
    }

    return null;
  }

  return (
    <div className="h-dvh w-full relative flex flex-col">
      <header className="absolute top-0 left-0 right-0 z-10 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <MainLogo className="h-10 w-auto text-white" />
          <LanguageSwitcher />
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="absolute inset-0">
          <Image
            src="https://picsum.photos/seed/wedding-mandap/1800/1200"
            alt="Elegant Indian wedding setup"
            fill
            className="object-cover"
            data-ai-hint="indian wedding mandap"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <Card className="relative z-10 w-full max-w-md">
            <CardHeader className="p-8">
                 <Select value={view.startsWith('planner') ? 'planner-login' : 'guest-login'} onValueChange={(v) => handleViewChange(v as "guest-login" | "planner-login")}>
                    <SelectTrigger className="w-full h-12 text-base">
                        <SelectValue placeholder="Select login type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="guest-login">{t("home.guest.title")}</SelectItem>
                        <SelectItem value="planner-login">{t("home.planner.title")}</SelectItem>
                    </SelectContent>
                </Select>
            </CardHeader>
          <CardContent className="px-8 space-y-6">
             {renderContent()}
          </CardContent>
          {renderFooter()}
        </Card>
      </main>
    </div>
  );
}

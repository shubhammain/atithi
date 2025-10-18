
"use client";

import { useState, useRef, useEffect, MouseEvent, TouchEvent } from "react";
import { Send, Sparkles, Loader2, Volume2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import {
  askAIWeddingAssistant,
  AIWeddingAssistantInput,
} from "@/ai/flows/ai-wedding-assistant";
import {
  textToSpeech,
  TextToSpeechInput,
} from "@/ai/flows/text-to-speech";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";

type Message = {
  role: "user" | "assistant";
  content: string;
  audioDataUri?: string;
  isPlaying?: boolean;
};

type Position = { x: number; y: number };

export default function AICompanion() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { t } = useLanguage();
  const { isAuthenticated, isPlannerAuthenticated } = useAuth();
  const pathname = usePathname();

  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<Position>({ x: 0, y: 0 });
  const dragRef = useRef<HTMLButtonElement>(null);
  const isClick = useRef(true);

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Set initial position safely on the client
    setPosition({ x: window.innerWidth - 88, y: window.innerHeight - 88 });
  }, []);

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    isClick.current = true;
    const currentPosition = dragRef.current?.getBoundingClientRect();
    if (currentPosition) {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      setDragStart({ x: clientX - currentPosition.left, y: clientY - currentPosition.top });
      setIsDragging(true);
    }
  };

  const handleDrag = (e: MouseEvent | TouchEvent) => {
    if (!isDragging) return;

    isClick.current = false;
    e.preventDefault();

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const newX = clientX - dragStart.x;
    const newY = clientY - dragStart.y;

    setPosition({
      x: Math.max(10, Math.min(newX, window.innerWidth - (dragRef.current?.offsetWidth || 0) - 10)),
      y: Math.max(10, Math.min(newY, window.innerHeight - (dragRef.current?.offsetHeight || 0) - 10))
    });
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleClick = () => {
    if (isClick.current) {
      setIsOpen(true);
    }
  }


  useEffect(() => {
    const handleMouseMove = (e: globalThis.MouseEvent) => handleDrag(e as unknown as MouseEvent);
    const handleTouchMove = (e: globalthis.TouchEvent) => {
        // Prevent page scroll
        e.preventDefault();
        handleDrag(e as unknown as TouchEvent);
    };
    
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('mouseup', handleDragEnd);
      window.addEventListener('touchend', handleDragEnd);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('mouseup', handleDragEnd);
      window.removeEventListener('touchend', handleDragEnd);
    };
  }, [isDragging, dragStart]);


  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const playAudio = (index: number) => {
    const message = messages[index];
    if (audioRef.current && message.audioDataUri) {
      // Pause currently playing audio if any
      if (!audioRef.current.paused) {
        audioRef.current.pause();
        const currentlyPlayingIndex = messages.findIndex(m => m.isPlaying);
        if (currentlyPlayingIndex !== -1) {
          setMessages(prev => prev.map((m, i) => i === currentlyPlayingIndex ? { ...m, isPlaying: false } : m));
        }
      }

      // If clicking the same message that is playing, just pause it.
      if (message.isPlaying) {
        return;
      }

      setMessages(prev => prev.map((m, i) => i === index ? { ...m, isPlaying: true } : { ...m, isPlaying: false }));
      audioRef.current.src = message.audioDataUri;
      audioRef.current.play();
      audioRef.current.onended = () => {
        setMessages(prev => prev.map((m, i) => i === index ? { ...m, isPlaying: false } : m));
      }
    }
  };

  const generateAndSetAudio = async (text: string, index: number) => {
    try {
      const audioInput: TextToSpeechInput = { text };
      const { audioDataUri } = await textToSpeech(audioInput);
      setMessages(prev => {
        const newMessages = [...prev];
        if (newMessages[index]) {
          newMessages[index].audioDataUri = audioDataUri;
        }
        return newMessages;
      });
    } catch (error) {
      console.error("TTS Error:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsLoading(true);

    try {
      const aiInput: AIWeddingAssistantInput = { question: currentInput };
      const result = await askAIWeddingAssistant(aiInput);
      const assistantMessage: Message = {
        role: "assistant",
        content: result.answer,
      };
      const assistantMessageIndex = messages.length + 1;
      setMessages((prev) => [...prev, assistantMessage]);

      // Generate audio in the background
      generateAndSetAudio(result.answer, assistantMessageIndex);

    } catch (error) {
      console.error("AI Assistant Error:", error);
      toast({
        variant: "destructive",
        title: t('ai.toast.error.title'),
        description: t('ai.toast.error.description'),
      });
      setMessages((prev) => prev.filter(m => m !== userMessage));
    } finally {
      setIsLoading(false);
    }
  };
  
  const showCompanion = isAuthenticated && !isPlannerAuthenticated;

  if (!isClient || !showCompanion) {
    return null;
  }

  return (
    <>
       <Button
          ref={dragRef}
          onClick={handleClick}
          onMouseDown={handleDragStart}
          onTouchStart={handleDragStart}
          style={{
            position: 'fixed',
            left: `${position.x}px`,
            top: `${position.y}px`,
            cursor: isDragging ? 'grabbing' : 'grab',
            touchAction: 'none',
          }}
          className="z-50 h-14 w-14 rounded-full shadow-lg transition-transform active:scale-110"
          aria-label={t('ai.ariaLabel')}
        >
          <Sparkles className="h-7 w-7" />
        </Button>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="flex flex-col">
          <SheetHeader className="pr-10">
            <SheetTitle className="font-headline flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              {t('ai.title')}
            </SheetTitle>
          </SheetHeader>
          <div className="flex-1 flex flex-col overflow-hidden">
            <ScrollArea className="flex-1 pr-6 -mr-6" ref={scrollAreaRef}>
              <div className="space-y-4 py-4">
                <div className="flex items-start gap-3">
                  <Avatar>
                    <AvatarImage
                      src="https://picsum.photos/seed/ai/40/40"
                      alt={t('ai.avatarAlt')}
                    />
                    <AvatarFallback>AI</AvatarFallback>
                  </Avatar>
                  <div className="bg-muted p-3 rounded-lg rounded-tl-none text-sm">
                    <p>{t('ai.welcomeMessage')}</p>
                  </div>
                </div>
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex items-start gap-3",
                      message.role === "user" ? "justify-end" : ""
                    )}
                  >
                    {message.role === "assistant" && (
                      <Avatar>
                        <AvatarImage
                          src="https://picsum.photos/seed/ai/40/40"
                          alt={t('ai.avatarAlt')}
                        />
                        <AvatarFallback>AI</AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={cn(
                        "p-3 rounded-lg text-sm max-w-[80%] group relative",
                        message.role === "user"
                          ? "bg-primary text-primary-foreground rounded-br-none"
                          : "bg-muted rounded-tl-none"
                      )}
                    >
                      <p>{message.content}</p>
                      {message.role === 'assistant' && (
                        <div className="absolute -bottom-2 -right-2">
                          {message.audioDataUri ? (
                            <Button size="icon" variant="ghost" className="h-6 w-6 rounded-full bg-background/50 backdrop-blur-sm" onClick={() => playAudio(index)}>
                              {message.isPlaying ? <Volume2 className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                            </Button>
                          ) : (
                            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                          )}
                        </div>

                      )}
                    </div>
                    {message.role === "user" && (
                      <Avatar>
                        <AvatarFallback>{t('ai.userAvatar')}</AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-start gap-3">
                    <Avatar>
                      <AvatarImage
                        src="https://picsum.photos/seed/ai/40/40"
                        alt={t('ai.avatarAlt')}
                      />
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                    <div className="bg-muted p-3 rounded-lg rounded-tl-none text-sm">
                      <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
          <SheetFooter>
            <form
              onSubmit={handleSubmit}
              className="flex w-full items-center space-x-2"
            >
              <Input
                id="message"
                placeholder={t('ai.inputPlaceholder')}
                value={input}
                onChange={handleInputChange}
                autoComplete="off"
                disabled={isLoading}
              />
              <Button
                type="submit"
                size="icon"
                disabled={isLoading || !input.trim()}
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span className="sr-only">{t('ai.send')}</span>
              </Button>
            </form>
          </SheetFooter>
          <audio ref={audioRef} className="hidden" />
        </SheetContent>
      </Sheet>
    </>
  );
}

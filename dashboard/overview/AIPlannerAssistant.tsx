
"use client";

import { useState, useRef, useEffect, MouseEvent, TouchEvent } from "react";
import { Send, Sparkles, Loader2 } from "lucide-react";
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
import { askAIPlannerAgent } from '@/ai/flows/ai-planner-agent';
import type { AIPlannerAgentInput } from '@/ai/schemas/ai-planner-agent-schemas';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type Position = { x: number; y: number };

export default function DraggableAIPlannerAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const { isPlannerAuthenticated } = useAuth();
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
    setPosition({ x: window.innerWidth - 160, y: window.innerHeight - 88 });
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
    if (!isDragging || !isClient) return;

    isClick.current = false;
    // For touch events, we may need to prevent default scrolling behavior
    if (e.cancelable) e.preventDefault();

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    if(clientX === undefined || clientY === undefined) return;

    const newX = clientX - dragStart.x;
    const newY = clientY - dragStart.y;
    
    const dragEl = dragRef.current;
    if (!dragEl) return;

    setPosition({
      x: Math.max(10, Math.min(newX, window.innerWidth - dragEl.offsetWidth - 10)),
      y: Math.max(10, Math.min(newY, window.innerHeight - dragEl.offsetHeight - 10))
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
    const handleTouchMove = (e: globalThis.TouchEvent) => handleDrag(e as unknown as TouchEvent);
    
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsLoading(true);

    try {
      const aiInput: AIPlannerAgentInput = { query: currentInput };
      const result = await askAIPlannerAgent(aiInput);
      const assistantMessage: Message = {
        role: "assistant",
        content: result.response,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("AI Planner Agent Error:", error);
      toast({
        variant: "destructive",
        title: "AI Agent Error",
        description: "There was a problem communicating with the AI agent.",
      });
      setMessages((prev) => prev.filter(m => m !== userMessage));
    } finally {
      setIsLoading(false);
    }
  };
  
  const showAgent = isPlannerAuthenticated && pathname.startsWith('/dashboard');

  if (!isClient || !showAgent) {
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
            touchAction: 'none', // Prevents scrolling on touch devices
          }}
          className="z-40 h-14 w-14 rounded-full shadow-lg transition-transform active:scale-110"
          aria-label="Open AI Planner Agent"
        >
          <Sparkles className="h-7 w-7" />
        </Button>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="flex flex-col">
          <SheetHeader className="pr-10">
            <SheetTitle className="font-headline flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Planner Agent
            </SheetTitle>
          </SheetHeader>
          <div className="flex-1 flex flex-col overflow-hidden">
            <ScrollArea className="flex-1 pr-6 -mr-6" ref={scrollAreaRef}>
              <div className="space-y-4 py-4">
                <div className="flex items-start gap-3">
                  <Avatar>
                    <AvatarImage src="https://picsum.photos/seed/ai-planner/40/40" alt="AI Planner Agent" />
                    <AvatarFallback>AI</AvatarFallback>
                  </Avatar>
                  <div className="bg-muted p-3 rounded-lg rounded-tl-none text-sm">
                    <p>Hello! I'm your AI agent. You can ask me to add tasks or send notifications. For example: "Add a task to call the caterer" or "Send a reminder to the Bride's side about the Sangeet practice."</p>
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
                        <AvatarImage src="https://picsum.photos/seed/ai-planner/40/40" alt="AI Planner Agent" />
                        <AvatarFallback>AI</AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={cn(
                        "p-3 rounded-lg text-sm max-w-[80%]",
                        message.role === "user"
                          ? "bg-primary text-primary-foreground rounded-br-none"
                          : "bg-muted rounded-tl-none"
                      )}
                    >
                      <p>{message.content}</p>
                    </div>
                    {message.role === "user" && (
                      <Avatar>
                        <AvatarImage src="https://picsum.photos/seed/planner-avatar/40/40" alt="Planner" />
                        <AvatarFallback>P</AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-start gap-3">
                    <Avatar>
                      <AvatarImage src="https://picsum.photos/seed/ai-planner/40/40" alt="AI Planner Agent" />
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
                placeholder="e.g., Add a task..."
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
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}

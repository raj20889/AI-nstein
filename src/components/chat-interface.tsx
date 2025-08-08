'use client';

import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Send, Loader2, User, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { useSpeechSynthesis } from '@/hooks/use-speech-synthesis';
import { getAiResponse } from '@/app/actions';
import { THINKING_MESSAGES } from '@/lib/constants';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area"

type Message = {
  id: number;
  role: 'user' | 'assistant';
  content: string;
};

type ChatProps = {
  mode: 'useless' | 'reverse' | 'memory';
  isVoiceMode: boolean;
};

export function ChatInterface({ mode, isVoiceMode }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: "Greetings, mortal. I am AI-nstein, the smartest dumb AI in the world. What useless information can I provide you with today?",
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [thinkingMessage, setThinkingMessage] = useState('');
  const [memory, setMemory] = useLocalStorage<string[]>('ai-nstein-memory', []);
  const scrollAreaRef = useRef<HTMLElement>(null);
  const { toast } = useToast();
  const { speak, sing } = useSpeechSynthesis();

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
          viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
        }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      setThinkingMessage(THINKING_MESSAGES[0]);
      interval = setInterval(() => {
        setThinkingMessage(
          THINKING_MESSAGES[Math.floor(Math.random() * THINKING_MESSAGES.length)]
        );
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);
  
  const handleAiResponse = (response: string) => {
      if (isVoiceMode) {
          if (Math.random() > 0.5) {
              speak(response);
          } else {
              sing(response);
          }
      }
  }

  const streamResponse = (text: string) => {
    const newAssistantMessage: Message = { id: Date.now(), role: 'assistant', content: '' };
    setMessages(prev => [...prev, newAssistantMessage]);

    const words = text.split(' ');
    let currentContent = '';
    
    words.forEach((word, index) => {
        setTimeout(() => {
            currentContent += (index > 0 ? ' ' : '') + word;
            setMessages(prev =>
              prev.map(msg => 
                msg.id === newAssistantMessage.id ? { ...msg, content: currentContent } : msg
              )
            );

            if(index === words.length - 1) {
              handleAiResponse(text);
            }
        }, index * 100); 
    });
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const newUserMessage: Message = { id: Date.now(), role: 'user', content: input };
    setMessages(prev => [...prev, newUserMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    const result = await getAiResponse({
      message: currentInput,
      mode,
      memory: mode === 'memory' ? memory : undefined,
    });

    setIsLoading(false);

    if (result.error) {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
      setMessages(prev => prev.slice(0,-1)); // remove user message if AI fails
      return;
    }

    if (result.response) {
      streamResponse(result.response);
    }
    
    if (mode === 'memory' && result.memory) {
      setMemory(result.memory);
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-background/30">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef as React.RefObject<HTMLDivElement>}>
        <div className="space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex items-start gap-3 animate-in fade-in-20 slide-in-from-bottom-5',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'assistant' && (
                <Avatar className="w-8 h-8 border-2 border-primary glow-primary">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Sparkles className="w-5 h-5"/>
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-md lg:max-w-2xl px-4 py-3 rounded-2xl break-words',
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground rounded-br-none'
                    : 'bg-secondary rounded-bl-none'
                )}
              >
                <p className="text-base">{message.content}{message.id === messages[messages.length - 1].id && messages[messages.length - 1].role === 'assistant' && isLoading ? '' : ''}</p>
              </div>
              {message.role === 'user' && (
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-accent text-accent-foreground">
                    <User className="w-5 h-5"/>
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3 animate-in fade-in-20">
              <Avatar className="w-8 h-8 border-2 border-primary glow-primary animate-pulse">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  <Sparkles className="w-5 h-5"/>
                </AvatarFallback>
              </Avatar>
              <div className="max-w-md px-4 py-3 rounded-2xl bg-secondary rounded-bl-none">
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-accent" />
                  <p className="text-sm text-muted-foreground italic">{thinkingMessage}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t border-primary/20 bg-background/50">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me something... I dare you."
            className="flex-1 bg-secondary border-primary/30 focus-visible:ring-accent text-base"
            disabled={isLoading}
            autoComplete="off"
          />
          <Button type="submit" size="icon" disabled={isLoading} className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:glow-primary active:scale-95">
            <Send className="w-5 h-5" />
          </Button>
        </form>
      </div>
    </div>
  );
}

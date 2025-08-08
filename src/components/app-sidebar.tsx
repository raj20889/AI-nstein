'use client';

import { BrainCircuit, Languages, History, Camera, Volume2, Bot } from 'lucide-react';
import { ConfusedRobotIcon, PotatoIcon } from '@/components/icons';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';

type SidebarProps = {
  className?: string;
  mode: string;
  setMode: (mode: string) => void;
  isVoiceMode: boolean;
  setVoiceMode: (isOn: boolean) => void;
  onDetectMood: () => void;
};

export function AppSidebar({
  className,
  mode,
  setMode,
  isVoiceMode,
  setVoiceMode,
  onDetectMood
}: SidebarProps) {
  return (
    <aside className={cn(
      "flex flex-col h-screen w-72 bg-background/60 backdrop-blur-sm border-r border-primary/20 p-4 space-y-6 text-foreground",
      className
    )}>
      <div className="flex items-center gap-3">
        <ConfusedRobotIcon className="w-10 h-10 text-primary" />
        <div>
          <h1 className="text-2xl font-bold text-glow-primary font-headline">AI-nstein</h1>
          <p className="text-xs text-accent">The Smartest Dumb AI</p>
        </div>
      </div>

      <Separator className="bg-primary/20" />

      <div>
        <h2 className="text-lg font-semibold mb-3 font-headline">Modes</h2>
        <RadioGroup value={mode} onValueChange={setMode} className="space-y-3">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="useless" id="r1" />
            <Label htmlFor="r1" className="flex items-center gap-2 cursor-pointer"><Bot className="w-4 h-4"/> Useless Answers</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="reverse" id="r2" />
            <Label htmlFor="r2" className="flex items-center gap-2 cursor-pointer"><Languages className="w-4 h-4"/> Reverse Translator</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="memory" id="r3" />
            <Label htmlFor="r3" className="flex items-center gap-2 cursor-pointer"><History className="w-4 h-4"/> Fake Memory</Label>
          </div>
        </RadioGroup>
      </div>

      <Separator className="bg-primary/20" />

      <div>
        <h2 className="text-lg font-semibold mb-3 font-headline">Tools</h2>
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <Label htmlFor="voice-mode" className="flex items-center gap-2 cursor-pointer">
                    <Volume2 className="w-4 h-4"/>
                    Voice Mode
                </Label>
                <Switch
                    id="voice-mode"
                    checked={isVoiceMode}
                    onCheckedChange={setVoiceMode}
                />
            </div>
            <Button variant="outline" className="w-full justify-start gap-2" onClick={onDetectMood}>
                <Camera className="w-4 h-4" />
                Detect Mood
            </Button>
        </div>
      </div>
      
      <div className="mt-auto text-center text-xs text-muted-foreground">
        <PotatoIcon className="w-6 h-6 mx-auto mb-1 text-primary/50" />
        <p>"AI-nstein changed nothing in my life, but I love it."</p>
        <p>&copy; {new Date().getFullYear()} Definitely a Real Company LLC</p>
      </div>
    </aside>
  );
}

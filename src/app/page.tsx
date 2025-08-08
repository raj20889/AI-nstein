'use client';

import { useState } from 'react';
import { AppSidebar } from '@/components/app-sidebar';
import { ChatInterface } from '@/components/chat-interface';
import { MoodDetector } from '@/components/mood-detector';

export default function Home() {
  const [mode, setMode] = useState<'useless' | 'reverse' | 'memory'>('useless');
  const [isVoiceMode, setVoiceMode] = useState(false);
  const [isMoodDetectorOpen, setMoodDetectorOpen] = useState(false);

  return (
    <main className="flex h-screen w-screen bg-background overflow-hidden">
      <AppSidebar
        mode={mode}
        setMode={(newMode) => setMode(newMode as any)}
        isVoiceMode={isVoiceMode}
        setVoiceMode={setVoiceMode}
        onDetectMood={() => setMoodDetectorOpen(true)}
      />
      <div className="flex-1 h-screen">
        <ChatInterface mode={mode} isVoiceMode={isVoiceMode} />
      </div>
      <MoodDetector open={isMoodDetectorOpen} onOpenChange={setMoodDetectorOpen} />
    </main>
  );
}

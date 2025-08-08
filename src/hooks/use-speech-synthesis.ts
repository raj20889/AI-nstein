'use client';

import { useState, useEffect, useCallback } from 'react';

export function useSpeechSynthesis() {
  const [isSupported, setIsSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setIsSupported(true);
      const handleVoicesChanged = () => {
        setVoices(window.speechSynthesis.getVoices());
      };
      window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
      handleVoicesChanged(); // initial load
      return () => {
        window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
        window.speechSynthesis.cancel();
      };
    }
  }, []);

  const speak = useCallback((text: string, onEnd?: () => void) => {
    if (!isSupported || isSpeaking) return;
    window.speechSynthesis.cancel(); // Cancel any previous speech
    const utterance = new SpeechSynthesisUtterance(text);
    
    const dramaticVoice = voices.find(v => v.name.includes('Google UK English Male')) || voices.find(v => v.lang.startsWith('en') && v.name.includes('Male')) || voices[0];
    if (dramaticVoice) {
        utterance.voice = dramaticVoice;
    }
    
    utterance.pitch = 0.8;
    utterance.rate = 0.9;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      onEnd?.();
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
    };
    window.speechSynthesis.speak(utterance);
  }, [isSupported, isSpeaking, voices]);
  
  const sing = useCallback((text: string, onEnd?: () => void) => {
    if (!isSupported || isSpeaking) return;
    window.speechSynthesis.cancel();
    const words = text.split(' ');
    let wordIndex = 0;

    const singWord = () => {
        if(wordIndex >= words.length) {
            setIsSpeaking(false);
            onEnd?.();
            return;
        }

        const utterance = new SpeechSynthesisUtterance(words[wordIndex]);
        const dramaticVoice = voices.find(v => v.name.includes('Google UK English Female')) || voices.find(v => v.lang.startsWith('en') && v.name.includes('Female')) || voices[0];
        if (dramaticVoice) {
            utterance.voice = dramaticVoice;
        }
        utterance.pitch = 1.2 + Math.sin(wordIndex / 2) * 0.4;
        utterance.rate = 0.8;
        utterance.onend = singWord;
        utterance.onerror = () => {
            setIsSpeaking(false);
        };
        window.speechSynthesis.speak(utterance);
        wordIndex++;
    };
    
    setIsSpeaking(true);
    singWord();
  }, [isSupported, isSpeaking, voices]);

  const memoizedSpeak = useCallback(speak, [speak]);
  const memoizedSing = useCallback(sing, [sing]);

  return { isSupported, isSpeaking, speak: memoizedSpeak, sing: memoizedSing };
}

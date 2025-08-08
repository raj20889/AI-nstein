'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2, Video, VideoOff } from 'lucide-react';
import { FAKE_MOODS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type MoodDetectorProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function MoodDetector({ open, onOpenChange }: MoodDetectorProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectedMood, setDetectedMood] = useState<string | null>(null);
  const { toast } = useToast();

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
      if (videoRef.current) videoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    if (open) {
      resetState();
      requestCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const resetState = () => {
    setHasPermission(null);
    setIsDetecting(false);
    setDetectedMood(null);
  };

  const requestCamera = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setHasPermission(false);
        toast({
            variant: 'destructive',
            title: 'Camera Not Supported',
            description: 'Your browser does not support camera access.',
        });
        return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setHasPermission(true);
    } catch (err) {
      console.error('Error accessing camera:', err);
      setHasPermission(false);
      toast({
        variant: 'destructive',
        title: 'Camera Access Denied',
        description:
          'Please enable camera permissions in your browser settings.',
      });
    }
  };

  const handleDetectMood = () => {
    setIsDetecting(true);
    setDetectedMood(null);
    setTimeout(() => {
      const randomMood =
        FAKE_MOODS[Math.floor(Math.random() * FAKE_MOODS.length)];
      setDetectedMood(randomMood);
      setIsDetecting(false);
    }, 2000 + Math.random() * 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-background/80 backdrop-blur-sm border-primary/50">
        <DialogHeader>
          <DialogTitle className="text-glow-primary">Mood Detector</DialogTitle>
          <DialogDescription>
            Let AI-nstein analyze your current emotional state. Or something.
          </DialogDescription>
        </DialogHeader>
        <div className="relative aspect-video w-full overflow-hidden rounded-md border border-primary/20 bg-secondary">
          <video ref={videoRef} autoPlay playsInline muted className="h-full w-full object-cover scale-x-[-1]" />
          
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            {hasPermission === null && (
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            )}

            {isDetecting && (
              <div className="flex items-center gap-2 text-accent bg-background/50 p-2 rounded-md">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Analyzing...</span>
              </div>
            )}
            
            {detectedMood && !isDetecting && (
               <div className="p-2 rounded-md bg-background/80 border border-accent glow-accent transition-all text-center">
                 <p className="text-lg font-medium text-accent text-glow-accent">{`"${detectedMood}"`}</p>
               </div>
            )}
          </div>
        </div>

        {hasPermission === false && (
            <Alert variant="destructive">
                <VideoOff className="h-4 w-4" />
                <AlertTitle>Camera Access Denied</AlertTitle>
                <AlertDescription>
                 Please enable camera permissions to use this feature.
                </AlertDescription>
            </Alert>
        )}

        <DialogFooter>
          <Button
            onClick={handleDetectMood}
            disabled={!hasPermission || isDetecting}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:glow-primary active:scale-95"
          >
            {isDetecting ? 'Detecting...' : 'Detect Mood'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

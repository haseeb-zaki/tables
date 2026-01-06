"use client";

import { useCallback, useRef, useState, useEffect } from "react";
import { DEFAULT_SPEECH_RATE, SPEECH_PITCH } from "@/lib/constants";

export interface UseSpeechOptions {
  rate?: number; // Speech rate (0.1 to 10)
}

export interface UseSpeechReturn {
  speak: (text: string, onComplete?: () => void) => void;
  pause: () => void;
  resume: () => void;
  cancel: () => void;
  mute: () => void;
  unmute: () => void;
  isMuted: boolean;
  isSpeaking: boolean;
  setRate: (rate: number) => void;
  currentRate: number;
}

/**
 * Custom hook for Web Speech API (SpeechSynthesis)
 * Provides child-friendly speech synthesis with configurable rate and pitch
 */
export function useSpeech(options?: UseSpeechOptions): UseSpeechReturn {
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechRate, setSpeechRate] = useState(options?.rate ?? DEFAULT_SPEECH_RATE);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const synthRef = useRef<typeof window.speechSynthesis | null>(null);
  const rateRef = useRef(speechRate);

  // Update rate ref when speechRate changes
  useEffect(() => {
    rateRef.current = speechRate;
  }, [speechRate]);

  // Initialize speech synthesis
  if (typeof window !== "undefined" && !synthRef.current) {
    synthRef.current = window.speechSynthesis;
  }

  const speak = useCallback(
    (text: string, onComplete?: () => void) => {
      if (!synthRef.current || isMuted) {
        // If muted, call onComplete immediately to continue playback
        if (onComplete) {
          setTimeout(onComplete, 100);
        }
        return;
      }

      // Cancel any ongoing speech
      synthRef.current.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = rateRef.current; // Use current rate from ref
      utterance.pitch = SPEECH_PITCH;
      utterance.lang = "en-US";

      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        utteranceRef.current = null;
        // Call completion callback when speech finishes
        if (onComplete) {
          onComplete();
        }
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        utteranceRef.current = null;
        // Call completion callback even on error to continue playback
        if (onComplete) {
          onComplete();
        }
      };

      utteranceRef.current = utterance;
      synthRef.current.speak(utterance);
    },
    [isMuted]
  );

  const pause = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.pause();
      setIsSpeaking(false);
    }
  }, []);

  const resume = useCallback(() => {
    if (synthRef.current && !isMuted) {
      synthRef.current.resume();
      setIsSpeaking(true);
    }
  }, [isMuted]);

  const cancel = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
      utteranceRef.current = null;
    }
  }, []);

  const mute = useCallback(() => {
    setIsMuted(true);
    cancel();
  }, [cancel]);

  const unmute = useCallback(() => {
    setIsMuted(false);
  }, []);

  const setRate = useCallback((rate: number) => {
    setSpeechRate(rate);
  }, []);

  return {
    speak,
    pause,
    resume,
    cancel,
    mute,
    unmute,
    isMuted,
    isSpeaking,
    setRate,
    currentRate: speechRate,
  };
}


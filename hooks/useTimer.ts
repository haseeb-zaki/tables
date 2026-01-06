"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface UseTimerReturn {
  remainingSeconds: number;
  isActive: boolean;
  start: (durationMinutes: number) => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  formatTime: (seconds: number) => string;
}

/**
 * Custom hook for countdown timer
 * Supports 5, 10, or 15 minute durations
 */
export function useTimer(onComplete?: () => void): UseTimerReturn {
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && remainingSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            setIsActive(false);
            if (onComplete) {
              onComplete();
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, remainingSeconds, onComplete]);

  const start = useCallback((durationMinutes: number) => {
    setRemainingSeconds(durationMinutes * 60);
    setIsActive(true);
  }, []);

  const pause = useCallback(() => {
    setIsActive(false);
  }, []);

  const resume = useCallback(() => {
    if (remainingSeconds > 0) {
      setIsActive(true);
    }
  }, [remainingSeconds]);

  const reset = useCallback(() => {
    setIsActive(false);
    setRemainingSeconds(0);
  }, []);

  const formatTime = useCallback((seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }, []);

  return {
    remainingSeconds,
    isActive,
    start,
    pause,
    resume,
    reset,
    formatTime,
  };
}


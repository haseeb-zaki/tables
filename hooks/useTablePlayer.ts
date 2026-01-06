"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSpeech } from "./useSpeech";
import { TableEntry } from "@/utils/tableData";
import { DEFAULT_REPEAT_COUNT, DEFAULT_DELAY_MS } from "@/lib/constants";

export type LearningMode = "normal" | "listenOnly" | "repeat";

export interface UseTablePlayerOptions {
  tableData: TableEntry[];
  repeatCount?: number;
  delayMs?: number;
  learningMode?: LearningMode;
  speechRate?: number;
  onLineChange?: (index: number) => void;
}

export interface UseTablePlayerReturn {
  currentIndex: number;
  isPlaying: boolean;
  isPaused: boolean;
  currentRepeat: number;
  play: () => void;
  pause: () => void;
  restart: () => void;
  previous: () => void;
  next: () => void;
  jumpTo: (index: number) => void;
}

/**
 * Main orchestration hook for table playback
 * Manages line-by-line playback with repeat and loop functionality
 * 
 * STATE STRUCTURE:
 * - currentIndex: tracks which table line is active (0 to tableData.length - 1)
 * - currentRepeat: tracks how many times the current line has been spoken (0 to repeatCount - 1)
 * - repeatCount: parent-controlled limit for how many times each line repeats
 * - isPlaying: whether playback is active
 * - loopEnabled: always true (tables loop automatically)
 * 
 * LOGIC FLOW:
 * 1. Speak table[currentIndex]
 * 2. When speech completes, increment currentRepeat
 * 3. IF currentRepeat < repeatCount → repeat same sentence
 * 4. IF currentRepeat === repeatCount:
 *    - reset currentRepeat to 0
 *    - increment currentIndex
 * 5. IF currentIndex reaches end:
 *    - loop back to start (currentIndex = 0)
 */
export function useTablePlayer({
  tableData,
  repeatCount = DEFAULT_REPEAT_COUNT,
  delayMs = DEFAULT_DELAY_MS,
  learningMode = "normal",
  speechRate,
  onLineChange,
}: UseTablePlayerOptions): UseTablePlayerReturn {
  // STATE: Track which line is active
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // STATE: Track how many times current line has been spoken
  const [currentRepeat, setCurrentRepeat] = useState(0);
  
  // STATE: Playback control
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const { speak, pause: pauseSpeech, cancel, isMuted, setRate } = useSpeech({ rate: speechRate });
  
  // Update speech rate when it changes
  useEffect(() => {
    if (speechRate !== undefined) {
      setRate(speechRate);
    }
  }, [speechRate, setRate]);
  
  // Refs to track state without causing re-renders
  const isPlayingRef = useRef(false);
  const currentIndexRef = useRef(0);
  const currentRepeatRef = useRef(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Refs to store latest values for callbacks
  const tableDataRef = useRef(tableData);
  const repeatCountRef = useRef(repeatCount);
  const delayMsRef = useRef(delayMs);
  const learningModeRef = useRef(learningMode);
  const playCurrentSentenceRef = useRef<() => void>(() => {});

  // Sync refs with props/state (including delayMs for real-time updates)
  useEffect(() => {
    tableDataRef.current = tableData;
    repeatCountRef.current = repeatCount;
    delayMsRef.current = delayMs;
    learningModeRef.current = learningMode;
  }, [tableData, repeatCount, delayMs, learningMode]);

  useEffect(() => {
    currentIndexRef.current = currentIndex;
    currentRepeatRef.current = currentRepeat;
  }, [currentIndex, currentRepeat]);

  // Scroll to current line when it changes
  useEffect(() => {
    if (onLineChange) {
      onLineChange(currentIndex);
    }
  }, [currentIndex, onLineChange]);

  /**
   * Speak the current sentence
   * This function is called to start speaking the current line
   */
  const playCurrentSentence = useCallback(() => {
    if (!isPlayingRef.current) return;

    const currentIdx = currentIndexRef.current;
    const tableData = tableDataRef.current;
    
    // Check bounds
    if (currentIdx < 0 || currentIdx >= tableData.length) {
      // Reset to start if out of bounds
      setCurrentIndex(0);
      setCurrentRepeat(0);
      currentIndexRef.current = 0;
      currentRepeatRef.current = 0;
      return;
    }

    const entry = tableData[currentIdx];
    if (!entry) return;

    // Handle speech completion inline to avoid circular dependency
    const handleSpeechComplete = () => {
      // Only proceed if still playing
      if (!isPlayingRef.current) return;

      const currentIdx = currentIndexRef.current;
      const currentRep = currentRepeatRef.current;
      const tableData = tableDataRef.current;
      const repeatCount = repeatCountRef.current;
      const delayMs = delayMsRef.current;
      const learningMode = learningModeRef.current;

      // Check if we've reached the end of the table
      if (currentIdx >= tableData.length) {
        // Loop back to start
        setCurrentIndex(0);
        setCurrentRepeat(0);
        currentIndexRef.current = 0;
        currentRepeatRef.current = 0;
        return;
      }

      // Handle repeat mode: stay on same line indefinitely
      if (learningMode === "repeat") {
        // Wait for delay, then repeat same line (use ref to get latest function)
        timeoutRef.current = setTimeout(() => {
          if (isPlayingRef.current) {
            playCurrentSentenceRef.current();
          }
        }, delayMs);
        return;
      }

      // Normal mode: repeat N times, then move to next line
      const nextRepeat = currentRep + 1;

      if (nextRepeat < repeatCount) {
        // Not done repeating yet - increment repeat count and speak again
        setCurrentRepeat(nextRepeat);
        currentRepeatRef.current = nextRepeat;
        
        // Wait for delay, then repeat same sentence (use ref to get latest function)
        timeoutRef.current = setTimeout(() => {
          if (isPlayingRef.current) {
            playCurrentSentenceRef.current();
          }
        }, delayMs);
      } else {
        // Done repeating current line - move to next line
        setCurrentRepeat(0);
        currentRepeatRef.current = 0;

        const nextIndex = currentIdx + 1;
        
        if (nextIndex < tableData.length) {
          // Move to next line
          setCurrentIndex(nextIndex);
          currentIndexRef.current = nextIndex;
          
          // Wait for delay, then speak next sentence (use ref to get latest function)
          timeoutRef.current = setTimeout(() => {
            if (isPlayingRef.current) {
              playCurrentSentenceRef.current();
            }
          }, delayMs);
        } else {
          // Reached end of table - loop back to start
          setCurrentIndex(0);
          setCurrentRepeat(0);
          currentIndexRef.current = 0;
          currentRepeatRef.current = 0;
          
          // Wait for delay, then start from beginning (use ref to get latest function)
          timeoutRef.current = setTimeout(() => {
            if (isPlayingRef.current) {
              playCurrentSentenceRef.current();
            }
          }, delayMs);
        }
      }
    };

    // Speak the current line with completion callback
    speak(entry.spoken, handleSpeechComplete);
  }, [speak]);

  // Update ref with latest playCurrentSentence function
  useEffect(() => {
    playCurrentSentenceRef.current = playCurrentSentence;
  }, [playCurrentSentence]);

  /**
   * Start or resume playback
   */
  const play = useCallback(() => {
    // Ensure ref is set before calling
    playCurrentSentenceRef.current = playCurrentSentence;
    
    if (isPaused) {
      // Resume from where we paused (keep current repeat count)
      setIsPaused(false);
      setIsPlaying(true);
      isPlayingRef.current = true;
      // Continue from current position
      playCurrentSentence();
    } else {
      // Start playing - reset repeat count to 0 for current line
      setIsPlaying(true);
      setIsPaused(false);
      isPlayingRef.current = true;
      setCurrentRepeat(0);
      currentRepeatRef.current = 0;
      // Start speaking current sentence from beginning
      playCurrentSentence();
    }
  }, [isPaused, playCurrentSentence]);

  /**
   * Pause playback
   */
  const pause = useCallback(() => {
    setIsPlaying(false);
    setIsPaused(true);
    isPlayingRef.current = false;
    pauseSpeech();
    
    // Clear any pending timeouts
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, [pauseSpeech]);

  /**
   * Restart from beginning
   */
  const restart = useCallback(() => {
    cancel();
    setIsPlaying(false);
    setIsPaused(false);
    isPlayingRef.current = false;
    setCurrentIndex(0);
    setCurrentRepeat(0);
    currentIndexRef.current = 0;
    currentRepeatRef.current = 0;
    
    // Clear any pending timeouts
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, [cancel]);

  /**
   * Go to previous line
   */
  const previous = useCallback(() => {
    if (currentIndex > 0) {
      cancel();
      setIsPlaying(false);
      setIsPaused(false);
      isPlayingRef.current = false;
      setCurrentIndex((prev) => prev - 1);
      setCurrentRepeat(0);
      currentIndexRef.current = currentIndex - 1;
      currentRepeatRef.current = 0;
      
      // Clear any pending timeouts
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    }
  }, [currentIndex, cancel]);

  /**
   * Go to next line
   */
  const next = useCallback(() => {
    if (currentIndex < tableData.length - 1) {
      cancel();
      setIsPlaying(false);
      setIsPaused(false);
      isPlayingRef.current = false;
      setCurrentIndex((prev) => prev + 1);
      setCurrentRepeat(0);
      currentIndexRef.current = currentIndex + 1;
      currentRepeatRef.current = 0;
      
      // Clear any pending timeouts
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    }
  }, [currentIndex, tableData.length, cancel]);

  /**
   * Jump to specific line
   */
  const jumpTo = useCallback(
    (index: number) => {
      if (index >= 0 && index < tableData.length) {
        cancel();
        setIsPlaying(false);
        setIsPaused(false);
        isPlayingRef.current = false;
        setCurrentIndex(index);
        setCurrentRepeat(0);
        currentIndexRef.current = index;
        currentRepeatRef.current = 0;
        
        // Clear any pending timeouts
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
      }
    },
    [tableData.length, cancel]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cancel();
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [cancel]);

  return {
    currentIndex,
    isPlaying,
    isPaused,
    currentRepeat,
    play,
    pause,
    restart,
    previous,
    next,
    jumpTo,
  };
}

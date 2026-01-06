"use client";

import { useSpeech } from "@/hooks/useSpeech";

interface ControlPanelProps {
  isPlaying: boolean;
  isPaused: boolean;
  onPlay: () => void;
  onPause: () => void;
  onRestart: () => void;
  onPrevious: () => void;
  onNext: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
}

/**
 * Control panel with large, child-friendly buttons
 * Play, Pause, Restart, Previous, Next, and Mute/Unmute
 */
export default function ControlPanel({
  isPlaying,
  isPaused,
  onPlay,
  onPause,
  onRestart,
  onPrevious,
  onNext,
  canGoPrevious,
  canGoNext,
}: ControlPanelProps) {
  const { isMuted, mute, unmute } = useSpeech();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 p-4 bg-white rounded-2xl shadow-lg">
      {/* Previous Button */}
      <button
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-secondary-500 hover:bg-secondary-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-xl md:text-2xl font-bold shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-secondary-300"
        aria-label="Previous line"
      >
        ⏮
      </button>

      {/* Play/Pause Button */}
      {isPlaying && !isPaused ? (
        <button
          onClick={onPause}
          className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary-500 hover:bg-primary-600 text-white text-2xl md:text-3xl font-bold shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-primary-300"
          aria-label="Pause"
        >
          ⏸
        </button>
      ) : (
        <button
          onClick={onPlay}
          className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary-500 hover:bg-primary-600 text-white text-2xl md:text-3xl font-bold shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-primary-300"
          aria-label="Play"
        >
          ▶
        </button>
      )}

      {/* Restart Button */}
      <button
        onClick={onRestart}
        className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-accent-500 hover:bg-accent-600 text-white text-xl md:text-2xl font-bold shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-accent-300"
        aria-label="Restart"
      >
        🔁
      </button>

      {/* Next Button */}
      <button
        onClick={onNext}
        disabled={!canGoNext}
        className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-secondary-500 hover:bg-secondary-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-xl md:text-2xl font-bold shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-secondary-300"
        aria-label="Next line"
      >
        ⏭
      </button>

      {/* Mute/Unmute Button */}
      <button
        onClick={() => (isMuted ? unmute() : mute())}
        className={`flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full text-white text-xl md:text-2xl font-bold shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 ${
          isMuted
            ? "bg-gray-500 hover:bg-gray-600 focus:ring-gray-300"
            : "bg-green-500 hover:bg-green-600 focus:ring-green-300"
        }`}
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? "🔇" : "🔊"}
      </button>
    </div>
  );
}


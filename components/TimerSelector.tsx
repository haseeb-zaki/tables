"use client";

import { TIMER_OPTIONS } from "@/lib/constants";
import { useTimer } from "@/hooks/useTimer";

interface TimerSelectorProps {
  onTimerComplete: () => void;
}

/**
 * Timer selector component with 5/10/15 minute options
 * Shows countdown timer when active
 */
export default function TimerSelector({ onTimerComplete }: TimerSelectorProps) {
  const { remainingSeconds, isActive, start, pause, resume, reset, formatTime } =
    useTimer(onTimerComplete);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
        Listening Time
      </h3>

      {!isActive && remainingSeconds === 0 && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-3 justify-center">
            {TIMER_OPTIONS.map((minutes) => (
              <button
                key={minutes}
                onClick={() => start(minutes)}
                className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold text-lg rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-primary-300"
                aria-label={`Set timer for ${minutes} minutes`}
              >
                {minutes} min
              </button>
            ))}
          </div>
        </div>
      )}

      {isActive && (
        <div className="space-y-4">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
              {formatTime(remainingSeconds)}
            </div>
            <p className="text-sm text-gray-600">Time remaining</p>
          </div>
          <div className="flex gap-3 justify-center">
            <button
              onClick={pause}
              className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-300"
              aria-label="Pause timer"
            >
              Pause
            </button>
            <button
              onClick={resume}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-green-300"
              aria-label="Resume timer"
            >
              Resume
            </button>
            <button
              onClick={reset}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-red-300"
              aria-label="Reset timer"
            >
              Reset
            </button>
          </div>
        </div>
      )}

      {!isActive && remainingSeconds > 0 && (
        <div className="text-center space-y-3">
          <div className="text-2xl font-semibold text-gray-700">
            Timer paused: {formatTime(remainingSeconds)}
          </div>
          <button
            onClick={resume}
            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-green-300"
            aria-label="Resume timer"
          >
            Resume Timer
          </button>
        </div>
      )}
    </div>
  );
}


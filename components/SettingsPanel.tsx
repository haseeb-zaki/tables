"use client";

import { useState, useEffect } from "react";
import { DEFAULT_REPEAT_COUNT, MIN_SPEECH_RATE, MAX_SPEECH_RATE, SPEECH_RATE_STEP, DEFAULT_SPEECH_RATE, MIN_DELAY_MS, MAX_DELAY_MS, DELAY_STEP_MS, DEFAULT_DELAY_MS } from "@/lib/constants";

interface SettingsPanelProps {
  repeatCount: number;
  onRepeatCountChange: (count: number) => void;
  speechRate: number;
  onSpeechRateChange: (rate: number) => void;
  delayMs: number;
  onDelayChange: (delay: number) => void;
}

/**
 * Settings panel for parent configuration
 * Allows setting repeat count, speech speed, and switching speed for each line
 */
export default function SettingsPanel({
  repeatCount,
  onRepeatCountChange,
  speechRate,
  onSpeechRateChange,
  delayMs,
  onDelayChange,
}: SettingsPanelProps) {
  const [localCount, setLocalCount] = useState(repeatCount);
  const [localRate, setLocalRate] = useState(speechRate);
  const [localDelay, setLocalDelay] = useState(delayMs);

  // Sync local values with prop changes
  useEffect(() => {
    setLocalRate(speechRate);
  }, [speechRate]);

  useEffect(() => {
    setLocalDelay(delayMs);
  }, [delayMs]);

  const handleRepeatChange = (value: number) => {
    if (value >= 1 && value <= 10) {
      setLocalCount(value);
      onRepeatCountChange(value);
    }
  };

  const handleRateChange = (value: number) => {
    const clampedValue = Math.max(MIN_SPEECH_RATE, Math.min(MAX_SPEECH_RATE, value));
    setLocalRate(clampedValue);
    onSpeechRateChange(clampedValue);
  };

  const handleDelayChange = (value: number) => {
    const clampedValue = Math.max(MIN_DELAY_MS, Math.min(MAX_DELAY_MS, value));
    setLocalDelay(clampedValue);
    onDelayChange(clampedValue);
  };

  const getSpeedLabel = (rate: number): string => {
    if (rate <= 0.6) return "Very Slow";
    if (rate <= 0.7) return "Slow";
    if (rate <= 0.9) return "Normal";
    if (rate <= 1.1) return "Fast";
    return "Very Fast";
  };

  const getDelayLabel = (delay: number): string => {
    const seconds = (delay / 1000).toFixed(1);
    if (delay <= 800) return "Very Fast";
    if (delay <= 1200) return "Fast";
    if (delay <= 1800) return "Normal";
    if (delay <= 2400) return "Slow";
    return "Very Slow";
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
        Settings
      </h3>
      <div className="space-y-4">
        <div>
          <label
            htmlFor="repeat-count"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Repeat Each Line
          </label>
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleRepeatChange(localCount - 1)}
              disabled={localCount <= 1}
              className="w-10 h-10 rounded-full bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200 disabled:cursor-not-allowed text-gray-700 font-bold text-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-300"
              aria-label="Decrease repeat count"
            >
              −
            </button>
            <input
              id="repeat-count"
              type="number"
              min="1"
              max="10"
              value={localCount}
              onChange={(e) => {
                const value = parseInt(e.target.value, 10);
                if (!isNaN(value)) {
                  handleRepeatChange(value);
                }
              }}
              className="w-20 text-center text-2xl font-bold text-gray-800 border-2 border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-4 focus:ring-primary-300 focus:border-primary-500"
              aria-label="Repeat count"
            />
            <button
              onClick={() => handleRepeatChange(localCount + 1)}
              disabled={localCount >= 10}
              className="w-10 h-10 rounded-full bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200 disabled:cursor-not-allowed text-gray-700 font-bold text-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-300"
              aria-label="Increase repeat count"
            >
              +
            </button>
          </div>
          <p className="text-xs text-gray-600 mt-2 text-center">
            Each line will repeat {localCount} time{localCount !== 1 ? "s" : ""} before
            moving to the next
          </p>
        </div>

        {/* Speech Speed Control */}
        <div>
          <label
            htmlFor="speech-speed"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Speech Speed
          </label>
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleRateChange(localRate - SPEECH_RATE_STEP)}
                disabled={localRate <= MIN_SPEECH_RATE}
                className="w-10 h-10 rounded-full bg-secondary-300 hover:bg-secondary-400 disabled:bg-gray-200 disabled:cursor-not-allowed text-gray-700 font-bold text-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-secondary-300"
                aria-label="Decrease speech speed"
              >
                −
              </button>
              <div className="flex-1">
                <input
                  id="speech-speed"
                  type="range"
                  min={MIN_SPEECH_RATE}
                  max={MAX_SPEECH_RATE}
                  step={SPEECH_RATE_STEP}
                  value={localRate}
                  onChange={(e) => {
                    const value = parseFloat(e.target.value);
                    handleRateChange(value);
                  }}
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
                  aria-label="Speech speed"
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>Slow</span>
                  <span className="font-semibold text-primary-600">
                    {getSpeedLabel(localRate)} ({localRate.toFixed(1)}x)
                  </span>
                  <span>Fast</span>
                </div>
              </div>
              <button
                onClick={() => handleRateChange(localRate + SPEECH_RATE_STEP)}
                disabled={localRate >= MAX_SPEECH_RATE}
                className="w-10 h-10 rounded-full bg-secondary-300 hover:bg-secondary-400 disabled:bg-gray-200 disabled:cursor-not-allowed text-gray-700 font-bold text-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-secondary-300"
                aria-label="Increase speech speed"
              >
                +
              </button>
            </div>
            <p className="text-xs text-gray-600 text-center">
              Adjust speed to match your child&apos;s learning pace
            </p>
          </div>
        </div>

        {/* Switching Speed Control */}
        <div>
          <label
            htmlFor="switching-speed"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Switching Speed
          </label>
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleDelayChange(localDelay - DELAY_STEP_MS)}
                disabled={localDelay <= MIN_DELAY_MS}
                className="w-10 h-10 rounded-full bg-accent-300 hover:bg-accent-400 disabled:bg-gray-200 disabled:cursor-not-allowed text-gray-700 font-bold text-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-accent-300"
                aria-label="Decrease switching speed"
              >
                −
              </button>
              <div className="flex-1">
                <input
                  id="switching-speed"
                  type="range"
                  min={MIN_DELAY_MS}
                  max={MAX_DELAY_MS}
                  step={DELAY_STEP_MS}
                  value={localDelay}
                  onChange={(e) => {
                    const value = parseInt(e.target.value, 10);
                    handleDelayChange(value);
                  }}
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent-500"
                  aria-label="Switching speed"
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>Fast Switch</span>
                  <span className="font-semibold text-accent-600">
                    {getDelayLabel(localDelay)} ({(localDelay / 1000).toFixed(1)}s)
                  </span>
                  <span>Slow Switch</span>
                </div>
              </div>
              <button
                onClick={() => handleDelayChange(localDelay + DELAY_STEP_MS)}
                disabled={localDelay >= MAX_DELAY_MS}
                className="w-10 h-10 rounded-full bg-accent-300 hover:bg-accent-400 disabled:bg-gray-200 disabled:cursor-not-allowed text-gray-700 font-bold text-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-accent-300"
                aria-label="Increase switching speed"
              >
                +
              </button>
            </div>
            <p className="text-xs text-gray-600 text-center">
              Time between sentences (faster = quicker progression)
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => {
              setLocalCount(DEFAULT_REPEAT_COUNT);
              onRepeatCountChange(DEFAULT_REPEAT_COUNT);
            }}
            className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-300"
            aria-label="Reset repeat to default"
          >
            Reset Repeat
          </button>
          <button
            onClick={() => {
              setLocalRate(DEFAULT_SPEECH_RATE);
              onSpeechRateChange(DEFAULT_SPEECH_RATE);
            }}
            className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-300"
            aria-label="Reset speed to default"
          >
            Reset Speed
          </button>
          <button
            onClick={() => {
              setLocalDelay(DEFAULT_DELAY_MS);
              onDelayChange(DEFAULT_DELAY_MS);
            }}
            className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-300"
            aria-label="Reset switching speed to default"
          >
            Reset Switch
          </button>
        </div>
      </div>
    </div>
  );
}


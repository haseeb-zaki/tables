"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useState, useCallback, useRef, useEffect } from "react";
import { useTableGenerator } from "@/hooks/useTableGenerator";
import { useTablePlayer, LearningMode } from "@/hooks/useTablePlayer";
import TableDisplay from "@/components/TableDisplay";
import ControlPanel from "@/components/ControlPanel";
import TimerSelector from "@/components/TimerSelector";
import ModeSelector from "@/components/ModeSelector";
import SettingsPanel from "@/components/SettingsPanel";
import { MIN_TABLE, MAX_TABLE, DEFAULT_REPEAT_COUNT, DEFAULT_SPEECH_RATE, DEFAULT_DELAY_MS } from "@/lib/constants";

/**
 * Client component for table page
 * Contains all interactive functionality
 */
export default function TablePageClient() {
  const params = useParams();
  const tableNumber = parseInt(params.number as string, 10);
  
  // Validate table number - use valid default for hooks
  const isValidTable = !isNaN(tableNumber) && tableNumber >= MIN_TABLE && tableNumber <= MAX_TABLE;
  const validTableNumber = isValidTable ? tableNumber : MIN_TABLE;

  // Generate table data (always call hooks, use valid number)
  const tableData = useTableGenerator(validTableNumber);

  // State for settings
  const [repeatCount, setRepeatCount] = useState(DEFAULT_REPEAT_COUNT);
  const [learningMode, setLearningMode] = useState<LearningMode>("normal");
  const [speechRate, setSpeechRate] = useState(DEFAULT_SPEECH_RATE);
  const [delayMs, setDelayMs] = useState(DEFAULT_DELAY_MS);

  // Initialize table player
  const player = useTablePlayer({
    tableData,
    repeatCount,
    learningMode,
    speechRate,
    delayMs, // Configurable delay between sentences
  });

  // Use refs to store player functions for cleanup
  const playerRef = useRef(player);
  const pauseRef = useRef(player.pause);
  const restartRef = useRef(player.restart);
  
  // Update refs when player changes
  useEffect(() => {
    playerRef.current = player;
    pauseRef.current = player.pause;
    restartRef.current = player.restart;
  }, [player]);

  // Handle timer completion - auto pause
  const handleTimerComplete = useCallback(() => {
    // Timer completed - pause playback
    pauseRef.current();
  }, []);

  // Handle back to home - stop playback before navigating
  // Using Link component instead of router.push for static export compatibility
  const handleBackToHome = useCallback(() => {
    // Stop all playback (cancel speech and clear timeouts)
    restartRef.current();
    pauseRef.current();
    // Navigation is handled by Link component
  }, []);

  // Cleanup: Stop playback when component unmounts (only on actual unmount)
  useEffect(() => {
    return () => {
      // Stop all playback when leaving the page
      // Use refs to avoid dependency issues
      restartRef.current();
      pauseRef.current();
    };
    // Empty dependency array - only run on unmount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Show error page if invalid table number
  if (!isValidTable) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Table Not Found
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Please select a table between {MIN_TABLE} and {MAX_TABLE}
          </p>
          <Link
            href="/"
            onClick={handleBackToHome}
            className="inline-block px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold text-lg rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-primary-300"
          >
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50 py-4 md:py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <Link
            href="/"
            onClick={handleBackToHome}
            className="inline-block mb-4 px-4 py-2 bg-white hover:bg-gray-100 text-gray-700 font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-300"
            aria-label="Go back to homepage"
          >
            ← Back to Home
          </Link>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-2">
            {tableNumber} × Table
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Learn the {tableNumber} times table
          </p>
        </div>

        {/* Progress Indicator - Moved to Top */}
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-gray-700">
              Progress
            </span>
            <span className="text-sm font-semibold text-gray-700">
              {player.currentIndex + 1} / {tableData.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-primary-500 h-4 rounded-full transition-all duration-300"
              style={{
                width: `${((player.currentIndex + 1) / tableData.length) * 100}%`,
              }}
            />
          </div>
          {player.currentRepeat > 0 && (
            <p className="text-xs text-gray-600 mt-2 text-center">
              Repeating line {player.currentRepeat + 1} of {repeatCount}
            </p>
          )}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Left Column - Table Display */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6">
              <TableDisplay
                tableData={tableData}
                currentIndex={player.currentIndex}
                learningMode={learningMode}
              />
            </div>
          </div>

          {/* Right Column - Controls and Settings */}
          <div className="space-y-6">
            {/* Control Panel */}
            <ControlPanel
              isPlaying={player.isPlaying}
              isPaused={player.isPaused}
              onPlay={player.play}
              onPause={player.pause}
              onRestart={player.restart}
              onPrevious={player.previous}
              onNext={player.next}
              canGoPrevious={player.currentIndex > 0}
              canGoNext={player.currentIndex < tableData.length - 1}
            />

            {/* Timer Selector */}
            <TimerSelector onTimerComplete={handleTimerComplete} />

            {/* Mode Selector */}
            <ModeSelector
              currentMode={learningMode}
              onModeChange={setLearningMode}
            />

            {/* Settings Panel */}
            <SettingsPanel
              repeatCount={repeatCount}
              onRepeatCountChange={setRepeatCount}
              speechRate={speechRate}
              onSpeechRateChange={setSpeechRate}
              delayMs={delayMs}
              onDelayChange={setDelayMs}
            />
          </div>
        </div>
      </div>
    </main>
  );
}



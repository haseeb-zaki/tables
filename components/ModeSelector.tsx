"use client";

import { LearningMode } from "@/hooks/useTablePlayer";

interface ModeSelectorProps {
  currentMode: LearningMode;
  onModeChange: (mode: LearningMode) => void;
}

/**
 * Learning mode selector component
 * Toggle between Normal, Listen Only, and Repeat modes
 */
export default function ModeSelector({
  currentMode,
  onModeChange,
}: ModeSelectorProps) {
  const modes: { value: LearningMode; label: string; description: string }[] = [
    {
      value: "normal",
      label: "Normal Mode",
      description: "Text + Voice",
    },
    {
      value: "listenOnly",
      label: "Listen Only",
      description: "Minimal UI + Voice",
    },
    {
      value: "repeat",
      label: "Repeat Mode",
      description: "Same line repeated",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
        Learning Mode
      </h3>
      <div className="space-y-2">
        {modes.map((mode) => (
          <button
            key={mode.value}
            onClick={() => onModeChange(mode.value)}
            className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all duration-200 ${
              currentMode === mode.value
                ? "bg-primary-500 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            } focus:outline-none focus:ring-4 focus:ring-primary-300`}
            aria-label={`Select ${mode.label}`}
            aria-pressed={currentMode === mode.value}
          >
            <div className="font-bold">{mode.label}</div>
            <div className="text-sm opacity-90">{mode.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
}


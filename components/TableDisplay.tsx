"use client";

import { useEffect, useRef } from "react";
import { TableEntry } from "@/utils/tableData";

interface TableDisplayProps {
  tableData: TableEntry[];
  currentIndex: number;
  learningMode: "normal" | "listenOnly" | "repeat";
}

/**
 * Displays all table lines with highlighting for current line
 * Supports smooth scrolling and minimal UI for listen-only mode
 */
export default function TableDisplay({
  tableData,
  currentIndex,
  learningMode,
}: TableDisplayProps) {
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Scroll to current line
  useEffect(() => {
    const currentLine = lineRefs.current[currentIndex];
    if (currentLine) {
      currentLine.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [currentIndex]);

  if (learningMode === "listenOnly") {
    // Minimal UI - just show current line
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <div className="text-center">
          <div className="text-6xl md:text-8xl font-bold text-primary-600 mb-4">
            {tableData[currentIndex]?.display}
          </div>
        </div>
      </div>
    );
  }

  // Normal mode - show all lines with highlighting
  return (
    <div className="w-full max-h-[60vh] overflow-y-auto px-4 py-6 space-y-2">
      {tableData.map((entry, index) => {
        const isCurrent = index === currentIndex;
        return (
          <div
            key={index}
            ref={(el) => {
              lineRefs.current[index] = el;
            }}
            className={`
              text-2xl md:text-3xl font-semibold py-3 px-4 rounded-lg transition-all duration-300
              ${
                isCurrent
                  ? "bg-accent-300 text-gray-900 scale-105 shadow-lg border-2 border-accent-500"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }
            `}
          >
            {entry.display}
          </div>
        );
      })}
    </div>
  );
}


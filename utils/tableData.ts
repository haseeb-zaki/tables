import { numberToWords } from "./numberToWords";
import { MIN_MULTIPLIER, MAX_MULTIPLIER } from "@/lib/constants";

export interface TableEntry {
  display: string; // e.g., "1 × 2 = 2"
  spoken: string; // e.g., "One times two equals two"
  multiplier: number;
  result: number;
}

/**
 * Generate multiplication table entries for a given number
 * Uses loops to generate entries from 1 to 20
 * @param tableNumber - The table number (e.g., 2 for 2× table)
 * @returns Array of table entries with display and spoken formats
 */
export function generateTable(tableNumber: number): TableEntry[] {
  const entries: TableEntry[] = [];

  // Loop from 1 to 20
  for (let multiplier = MIN_MULTIPLIER; multiplier <= MAX_MULTIPLIER; multiplier++) {
    const result = multiplier * tableNumber;
    
    // Display format: "1 × 2 = 2"
    const display = `${multiplier} × ${tableNumber} = ${result}`;
    
    // Spoken format: "One times two equals two"
    const multiplierWord = numberToWords(multiplier);
    const tableNumberWord = numberToWords(tableNumber);
    const resultWord = numberToWords(result);
    const spoken = `${multiplierWord} times ${tableNumberWord} equals ${resultWord}`;

    entries.push({
      display,
      spoken,
      multiplier,
      result,
    });
  }

  return entries;
}


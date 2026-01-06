"use client";

import TableCard from "@/components/TableCard";
import { MIN_TABLE, MAX_TABLE } from "@/lib/constants";

/**
 * Homepage with table cards (2-20)
 * Displays grid of colorful table cards that navigate to individual table pages
 */
export default function Home() {
  // Generate table numbers from 2 to 20
  const tableNumbers = Array.from(
    { length: MAX_TABLE - MIN_TABLE + 1 },
    (_, i) => i + MIN_TABLE
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
            Learn Tables Easily (2–20)
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Click on any table to start learning!
          </p>
        </div>

        {/* Table Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {tableNumbers.map((tableNumber) => (
            <TableCard key={tableNumber} tableNumber={tableNumber} />
          ))}
        </div>
      </div>
    </main>
  );
}

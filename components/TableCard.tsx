"use client";

import Link from "next/link";

interface TableCardProps {
  tableNumber: number;
}

/**
 * Table card component for homepage
 * Large, colorful card that navigates to the table page
 */
export default function TableCard({ tableNumber }: TableCardProps) {
  return (
    <Link
      href={`/table/${tableNumber}`}
      className="group relative flex items-center justify-center h-32 md:h-40 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 hover:from-primary-500 hover:to-primary-700 text-white font-bold text-3xl md:text-4xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-primary-300"
      aria-label={`Learn ${tableNumber} times table`}
      suppressHydrationWarning
    >
      <span className="relative z-10">{tableNumber} × Table</span>
      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300" suppressHydrationWarning />
    </Link>
  );
}


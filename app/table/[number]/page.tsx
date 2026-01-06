import { MIN_TABLE, MAX_TABLE } from "@/lib/constants";
import TablePageClient from "./TablePageClient";

/**
 * Generate static params for all table pages (2-20)
 * This pre-builds all routes at build time for static export
 * 
 * STATIC EXPORT: All table pages are pre-rendered at build time
 */
export function generateStaticParams() {
  return Array.from({ length: MAX_TABLE - MIN_TABLE + 1 }, (_, i) => ({
    number: String(i + MIN_TABLE),
  }));
}

/**
 * Server component wrapper for table page
 * Renders the client component with all interactive features
 * 
 * STATIC EXPORT: This page is pre-rendered at build time for all tables 2-20
 */
export default function TablePage() {
  return <TablePageClient />;
}

"use client";

import { useMemo } from "react";
import { generateTable, TableEntry } from "@/utils/tableData";

/**
 * Custom hook to generate table data for a given number
 * @param tableNumber - The table number (2-20)
 * @returns Array of table entries
 */
export function useTableGenerator(tableNumber: number): TableEntry[] {
  const tableData = useMemo(() => {
    return generateTable(tableNumber);
  }, [tableNumber]);

  return tableData;
}


"use client";

import { useState, useEffect, useMemo } from "react";
import { getLineData } from "@/lib/api/line";
import { LineData, LineStats } from "@/types/api/line";

export function useLineData() {
  const [data, setData] = useState<LineData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    getLineData()
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo<LineStats>(() => {
    if (data.length === 0) {
      return {
        totalInMessages: 0,
        totalOutMessages: 0,
        totalActiveThreads: 0,
        totalGrandMessages: 0,
        avgMonthlyInMessages: 0,
        avgPortionInMsg: 0,
      };
    }

    const totalInMessages = data.reduce((sum, item) => sum + item.inMessages, 0);
    const totalOutMessages = data.reduce((sum, item) => sum + item.outMessages, 0);
    const totalActiveThreads = data.reduce((sum, item) => sum + item.activeThreads, 0);
    const totalGrandMessages = data.reduce((sum, item) => sum + item.inMessages + item.outMessages, 0);
    const avgMonthlyInMessages = Math.round(totalInMessages / data.length);
    const avgPortionInMsg = data.reduce((sum, item) => sum + item.portionInMsg, 0) / data.length;

    return {
      totalInMessages,
      totalOutMessages,
      totalActiveThreads,
      totalGrandMessages,
      avgMonthlyInMessages,
      avgPortionInMsg,
    };
  }, [data]);

  return { data, stats, loading, error };
}

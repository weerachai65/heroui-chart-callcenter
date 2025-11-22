"use client";

import { useState, useEffect, useMemo } from "react";
import { getCallCenterMonthlyData } from "@/lib/api/call-center-overview";
import { CallCenterMonthlyData, CallCenterOverviewStats } from "@/types/api/call-center-overview";

export function useCallCenterData() {
  const [data, setData] = useState<CallCenterMonthlyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    getCallCenterMonthlyData()
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo<CallCenterOverviewStats>(() => {
    if (data.length === 0) {
      return {
        totalCalls: 0,
        totalAnswered: 0,
        totalMissed: 0,
        avgAnswerRate: 0,
        avgCallDuration: 0,
        avgWaitTime: 0,
      };
    }

    const totalCalls = data.reduce((sum, item) => sum + item.totalCalls, 0);
    const totalAnswered = data.reduce((sum, item) => sum + item.answeredCalls, 0);
    const totalMissed = data.reduce((sum, item) => sum + item.missedCalls, 0);
    const avgAnswerRate = (totalAnswered / totalCalls) * 100;
    const avgCallDuration = data.reduce((sum, item) => sum + item.avgCallDuration, 0) / data.length;
    const avgWaitTime = data.reduce((sum, item) => sum + item.avgWaitTime, 0) / data.length;

    return {
      totalCalls,
      totalAnswered,
      totalMissed,
      avgAnswerRate,
      avgCallDuration,
      avgWaitTime,
    };
  }, [data]);

  return { data, stats, loading, error };
}

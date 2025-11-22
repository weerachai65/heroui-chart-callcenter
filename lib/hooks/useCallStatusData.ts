"use client";

import { useState, useEffect, useMemo } from "react";
import { getCallStatusData, getCallNoAnswerBreakdown } from "@/lib/api/call-center";
import { CallStatusData, CallNoAnswerBreakdown, CallCenterStats } from "@/types/api/call-center";

export function useCallStatusData() {
  const [data, setData] = useState<CallStatusData[]>([]);
  const [breakdown, setBreakdown] = useState<CallNoAnswerBreakdown[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    Promise.all([getCallStatusData(), getCallNoAnswerBreakdown()])
      .then(([statusData, breakdownData]) => {
        setData(statusData);
        setBreakdown(breakdownData);
      })
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo<CallCenterStats>(() => {
    const answered = data.find((item) => item.status.includes("Answer"))?.count ?? 0;
    const noAnswer = data.find((item) => item.status.includes("NoAnswer"))?.count ?? 0;
    const totalCalls = data.find((item) => item.status === "รวมทั้งหมด")?.count ?? 0;
    const answerPercentage = data.find((item) => item.status.includes("Answer"))?.percentage ?? 0;
    const noAnswerPercentage = data.find((item) => item.status.includes("NoAnswer"))?.percentage ?? 0;

    return {
      answered,
      noAnswer,
      totalCalls,
      answerPercentage,
      noAnswerPercentage,
    };
  }, [data]);

  return { data, breakdown, stats, loading, error };
}

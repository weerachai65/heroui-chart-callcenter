"use client";

import { useState, useEffect, useMemo } from "react";
import { getMissCallData } from "@/lib/api/miss-call";
import { MissCallRecord, MissCallStats } from "@/types/api/miss-call";

export function useMissCallData() {
  const [data, setData] = useState<MissCallRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    getMissCallData()
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo<MissCallStats>(() => {
    if (data.length === 0) {
      return {
        total: 0,
        noAnswer: 0,
        contactedBack: 0,
        operator: 0,
      };
    }

    const total = data.length;
    const noAnswer = data.filter((item) => item.status === "NoAnswer").length;
    const contactedBack = data.filter((item) => item.status === "ติดต่อกลับแล้ว").length;
    const operator = data.filter((item) => item.status.startsWith("operator")).length;

    return {
      total,
      noAnswer,
      contactedBack,
      operator,
    };
  }, [data]);

  return { data, stats, loading, error };
}

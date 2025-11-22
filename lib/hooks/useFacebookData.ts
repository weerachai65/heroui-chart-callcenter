"use client";

import { useState, useEffect, useMemo } from "react";
import { getFacebookData } from "@/lib/api/facebook";
import { FacebookData, FacebookStats } from "@/types/api/facebook";

export function useFacebookData() {
  const [data, setData] = useState<FacebookData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    getFacebookData()
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo<FacebookStats>(() => {
    if (data.length === 0) {
      return {
        totalNewCustomers: 0,
        avgResponseRate: 0,
        avgResponseTime: 0,
        avgMonthlyNewCustomers: 0,
      };
    }

    const totalNewCustomers = data.reduce((sum, item) => sum + item.newCustomers, 0);
    const avgResponseRate = data.reduce((sum, item) => sum + item.responseRate, 0) / data.length;
    const avgResponseTime = Math.round(data.reduce((sum, item) => sum + item.responseTime, 0) / data.length);
    const avgMonthlyNewCustomers = Math.round(totalNewCustomers / data.length);

    return {
      totalNewCustomers,
      avgResponseRate,
      avgResponseTime,
      avgMonthlyNewCustomers,
    };
  }, [data]);

  return { data, stats, loading, error };
}

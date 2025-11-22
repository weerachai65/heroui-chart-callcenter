"use client";

import { useState, useEffect, useMemo } from "react";
import { getComplaintsData } from "@/lib/api/complaints";
import { ComplaintsData, ComplaintsStats } from "@/types/api/complaints";

export function useComplaintsData() {
  const [data, setData] = useState<ComplaintsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    getComplaintsData()
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo<ComplaintsStats>(() => {
    if (data.length === 0) {
      return {
        totalResolved: 0,
        totalUnresolved: 0,
        avgResolvePercentage: 0,
        totalComplaints: 0,
      };
    }

    const totalResolved = data.reduce((sum, item) => sum + item.resolved, 0);
    const totalUnresolved = data.reduce((sum, item) => sum + item.unresolved, 0);
    const totalComplaints = totalResolved + totalUnresolved;
    const avgResolvePercentage = data.reduce((sum, item) => sum + item.resolvePercentage, 0) / data.length;

    return {
      totalResolved,
      totalUnresolved,
      avgResolvePercentage,
      totalComplaints,
    };
  }, [data]);

  return { data, stats, loading, error };
}

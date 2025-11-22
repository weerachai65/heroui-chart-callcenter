import { useState, useEffect } from 'react';
import { getMonthlyComplaints } from '@/lib/api/monthly-complaints';
import { MonthlyComplaintData } from '@/types/api/monthly-complaints';

interface UseMonthlyComplaintsDataReturn {
  data: MonthlyComplaintData[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useMonthlyComplaintsData(): UseMonthlyComplaintsDataReturn {
  const [data, setData] = useState<MonthlyComplaintData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await getMonthlyComplaints();
      setData(response.data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    data,
    isLoading,
    error,
    refetch: fetchData,
  };
}

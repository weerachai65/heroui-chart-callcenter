import { useState, useEffect } from 'react';
import { getComplaintTrends } from '@/lib/api/complaint-trends';
import { ComplaintTrendData } from '@/types/api/complaint-trends';

interface UseComplaintTrendsDataReturn {
  data: ComplaintTrendData[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useComplaintTrendsData(): UseComplaintTrendsDataReturn {
  const [data, setData] = useState<ComplaintTrendData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await getComplaintTrends();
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

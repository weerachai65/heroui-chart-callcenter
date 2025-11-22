import { useState, useEffect } from 'react';
import { getComplimentData } from '@/lib/api/compliment';
import { ComplimentData } from '@/types/api/compliment';

interface UseComplimentDataReturn {
  data: ComplimentData[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useComplimentData(): UseComplimentDataReturn {
  const [data, setData] = useState<ComplimentData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await getComplimentData();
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

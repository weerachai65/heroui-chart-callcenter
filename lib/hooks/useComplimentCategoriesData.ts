import { useState, useEffect } from 'react';
import { getComplimentCategoriesData } from '@/lib/api/compliment-categories';
import { ComplimentCategoryData } from '@/types/api/compliment-categories';

interface UseComplimentCategoriesDataReturn {
  data: ComplimentCategoryData[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useComplimentCategoriesData(): UseComplimentCategoriesDataReturn {
  const [data, setData] = useState<ComplimentCategoryData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await getComplimentCategoriesData();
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

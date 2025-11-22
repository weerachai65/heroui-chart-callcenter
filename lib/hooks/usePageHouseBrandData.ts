import { useState, useEffect } from 'react';
import { PageHouseBrandData } from '@/types/api/page-house-brand';
import { getPageHouseBrandData } from '@/lib/api/page-house-brand';

interface UsePageHouseBrandDataReturn {
  data: PageHouseBrandData[];
  isLoading: boolean;
  error: Error | null;
}

export function usePageHouseBrandData(): UsePageHouseBrandDataReturn {
  const [data, setData] = useState<PageHouseBrandData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getPageHouseBrandData();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch data'));
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, isLoading, error };
}

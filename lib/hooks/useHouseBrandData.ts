'use client';

import { useState, useEffect } from 'react';
import { getHouseBrandData } from '@/lib/api/house-brand';
import { HouseBrandData } from '@/types/api/house-brand';

export function useHouseBrandData() {
  const [data, setData] = useState<HouseBrandData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getHouseBrandData();
        setData(response.data);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, isLoading, error };
}

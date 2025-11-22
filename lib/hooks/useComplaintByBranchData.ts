import { useState, useEffect } from 'react';
import { getComplaintByBranch } from '@/lib/api/complaint-by-branch';
import { ComplaintByBranchData } from '@/types/api/complaint-by-branch';

interface UseComplaintByBranchDataReturn {
  data: ComplaintByBranchData[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useComplaintByBranchData(): UseComplaintByBranchDataReturn {
  const [data, setData] = useState<ComplaintByBranchData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await getComplaintByBranch();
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

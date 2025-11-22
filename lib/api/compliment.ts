import { ComplimentResponse } from '@/types/api/compliment';

export async function getComplimentData(): Promise<ComplimentResponse> {
  try {
    // TODO: Replace with actual API endpoint
    // const response = await fetch('/api/compliment');
    // if (!response.ok) throw new Error('Failed to fetch compliment data');
    // return await response.json();

    // Mock data
    return {
      data: [
        { month: 'Jul', value: 9 },
        { month: 'Aug', value: 14 },
        { month: 'Sep', value: 8 },
        { month: 'Oct', value: 12 },
        { month: 'Nov', value: 21 },
        { month: 'Dec', value: 21 },
        { month: 'Jan', value: 9 },
        { month: 'Feb', value: 14 },
        { month: 'Mar', value: 17 },
        { month: 'Apr', value: 8 },
        { month: 'May', value: 10 },
        { month: 'Jun', value: 16 },
        { month: 'Jul', value: 14 },
      ],
      total: 173,
    };
  } catch (error) {
    console.error('Error fetching compliment data:', error);
    throw error;
  }
}

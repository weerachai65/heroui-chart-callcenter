import { ComplaintTrendsResponse } from '@/types/api/complaint-trends';

export async function getComplaintTrends(): Promise<ComplaintTrendsResponse> {
  try {
    // TODO: Replace with actual API endpoint
    // const response = await fetch('/api/complaint-trends');
    // if (!response.ok) throw new Error('Failed to fetch complaint trends data');
    // return await response.json();

    // Mock data based on the chart image
    return {
      data: [
        { month: 'Jul', complaints: 103, cumulativeWeek: 87 },
        { month: 'Aug', complaints: 110, cumulativeWeek: 87 },
        { month: 'Sep', complaints: 108, cumulativeWeek: 87 },
        { month: 'Oct', complaints: 100, cumulativeWeek: 87 },
        { month: 'Nov', complaints: 101, cumulativeWeek: 88 },
        { month: 'Dec', complaints: 104, cumulativeWeek: 89 },
        { month: 'Jan', complaints: 103, cumulativeWeek: 90 },
        { month: 'Feb', complaints: 90, cumulativeWeek: 90 },
        { month: 'Mar', complaints: 125, cumulativeWeek: 91 },
        { month: 'Apr', complaints: 137, cumulativeWeek: 92 },
        { month: 'May', complaints: 156, cumulativeWeek: 92 },
        { month: 'Jun', complaints: 161, cumulativeWeek: 92 },
        { month: 'Jul', complaints: 184, cumulativeWeek: 92 },
      ],
      total: 1582,
    };
  } catch (error) {
    console.error('Error fetching complaint trends:', error);
    throw error;
  }
}

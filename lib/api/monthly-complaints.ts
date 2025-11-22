import { MonthlyComplaintsResponse } from '@/types/api/monthly-complaints';

export async function getMonthlyComplaints(): Promise<MonthlyComplaintsResponse> {
  try {
    // TODO: Replace with actual API endpoint
    // const response = await fetch('/api/monthly-complaints');
    // if (!response.ok) throw new Error('Failed to fetch monthly complaints data');
    // return await response.json();

    // Mock data based on the chart image
    return {
      data: [
        { branch: 'LG', complaints: 3 },
        { branch: 'UD', complaints: 2 },
        { branch: 'LY', complaints: 2 },
        { branch: 'SY', complaints: 2 },
        { branch: 'SN', complaints: 2 },
        { branch: 'NB', complaints: 1 },
        { branch: 'CU', complaints: 1 },
        { branch: 'DKT', complaints: 1 },
        { branch: 'TP', complaints: 1 },
        { branch: 'NY', complaints: 1 },
        { branch: 'NN', complaints: 1 },
        { branch: 'BDU', complaints: 1 },
        { branch: 'BK', complaints: 1 },
        { branch: 'PJ', complaints: 1 },
        { branch: 'PCR', complaints: 1 },
        { branch: 'PY', complaints: 1 },
        { branch: 'POT', complaints: 1 },
        { branch: 'SMI', complaints: 1 },
        { branch: 'SKL', complaints: 1 },
        { branch: 'UT', complaints: 1 },
      ],
      total: 25,
    };
  } catch (error) {
    console.error('Error fetching monthly complaints:', error);
    throw error;
  }
}

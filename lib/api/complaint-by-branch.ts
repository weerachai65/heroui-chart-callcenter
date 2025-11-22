import { ComplaintByBranchResponse } from '@/types/api/complaint-by-branch';

export async function getComplaintByBranch(): Promise<ComplaintByBranchResponse> {
  try {
    // TODO: Replace with actual API endpoint
    // const response = await fetch('/api/complaint-by-branch');
    // if (!response.ok) throw new Error('Failed to fetch complaint by branch data');
    // return await response.json();

    // Mock data based on the chart image
    return {
      data: [
        { branch: 'SMI', complaints: 14, level: 14 },
        { branch: 'UD', complaints: 7, level: 7 },
        { branch: 'KS', complaints: 7, level: 7 },
        { branch: 'LG', complaints: 5, level: 5 },
        { branch: 'TP', complaints: 5, level: 5 },
        { branch: 'NY', complaints: 5, level: 5 },
        { branch: 'SY', complaints: 5, level: 5 },
        { branch: 'PK', complaints: 5, level: 5 },
        { branch: 'CB', complaints: 4, level: 4 },
        { branch: 'NS', complaints: 4, level: 4 },
        { branch: 'SL', complaints: 4, level: 4 },
        { branch: 'PYP', complaints: 4, level: 4 },
        { branch: 'PI', complaints: 4, level: 4 },
        { branch: 'PMI', complaints: 4, level: 4 },
        { branch: 'KK', complaints: 3, level: 3 },
        { branch: 'NK', complaints: 3, level: 3 },
        { branch: 'CP', complaints: 3, level: 3 },
        { branch: 'PL', complaints: 3, level: 3 },
        { branch: 'TR', complaints: 3, level: 3 },
        { branch: 'PY', complaints: 3, level: 3 },
        { branch: 'PN', complaints: 3, level: 3 },
        { branch: 'LY', complaints: 3, level: 3 },
        { branch: 'PU', complaints: 3, level: 3 },
        { branch: 'CU', complaints: 3, level: 3 },
        { branch: 'CI', complaints: 3, level: 3 },
        { branch: 'RN', complaints: 3, level: 3 },
        { branch: 'CPNS', complaints: 3, level: 3 },
        { branch: 'DD', complaints: 3, level: 3 },
        { branch: 'WSA', complaints: 3, level: 3 },
        { branch: 'RE', complaints: 2, level: 2 },
        { branch: 'NP', complaints: 2, level: 2 },
        { branch: 'RB', complaints: 2, level: 2 },
        { branch: 'MS', complaints: 2, level: 2 },
        { branch: 'SN', complaints: 2, level: 2 },
      ],
      total: 154,
    };
  } catch (error) {
    console.error('Error fetching complaint by branch:', error);
    throw error;
  }
}

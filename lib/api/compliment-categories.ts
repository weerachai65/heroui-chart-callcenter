import { ComplimentCategoriesResponse } from '@/types/api/compliment-categories';

export async function getComplimentCategoriesData(): Promise<ComplimentCategoriesResponse> {
  try {
    // TODO: Replace with actual API endpoint
    // const response = await fetch('/api/compliment-categories');
    // if (!response.ok) throw new Error('Failed to fetch compliment categories data');
    // return await response.json();

    // Mock data
    return {
      data: [
        {
          month: 'Jul',
          feedback_categories: [
            { name: 'NP', count: 1 },
            { name: 'RB', count: 1 },
            { name: 'CP', count: 1 },
            { name: 'MD', count: 2 },
            { name: 'LG', count: 1 },
            { name: 'TP', count: 1 },
            { name: 'NY', count: 1 },
            { name: 'SY', count: 2 },
            { name: 'AT', count: 2 },
            { name: 'SAN', count: 1 },
          ],
        },
        {
          month: 'Aug',
          feedback_categories: [
            { name: 'CB', count: 2 },
            { name: 'NP', count: 2 },
            { name: 'LG', count: 1 },
            { name: 'SS', count: 2 },
            { name: 'NY', count: 1 },
            { name: 'SAN', count: 1 },
          ],
        },
        {
          month: 'Sep',
          feedback_categories: [
            { name: 'NP', count: 1 },
            { name: 'SS', count: 2 },
            { name: 'NY', count: 1 },
            { name: 'AT', count: 1 },
            { name: 'PU', count: 1 },
            { name: 'SAN', count: 1 },
          ],
        },
        {
          month: 'Oct',
          feedback_categories: [
            { name: 'CB', count: 1 },
            { name: 'TP', count: 2 },
            { name: 'SS', count: 2 },
            { name: 'SY', count: 1 },
            { name: 'NR', count: 2 },
            { name: 'SH', count: 1 },
            { name: 'KTB', count: 1 },
          ],
        },
        {
          month: 'Nov',
          feedback_categories: [
            { name: 'WK', count: 1 },
            { name: 'RY', count: 1 },
            { name: 'RB', count: 1 },
            { name: 'PL', count: 1 },
            { name: 'PN', count: 1 },
            { name: 'AY', count: 3 },
            { name: 'NY', count: 1 },
            { name: 'SD', count: 2 },
            { name: 'SH', count: 1 },
            { name: 'KTB', count: 1 },
          ],
        },
        {
          month: 'Dec',
          feedback_categories: [
            { name: 'WK', count: 1 },
            { name: 'RY', count: 1 },
            { name: 'NP', count: 3 },
            { name: 'LB', count: 1 },
            { name: 'TR', count: 1 },
            { name: 'TP', count: 1 },
            { name: 'SS', count: 1 },
            { name: 'AY', count: 2 },
            { name: 'NY', count: 1 },
            { name: 'KJ', count: 3 },
            { name: 'SH', count: 1 },
            { name: 'AT', count: 1 },
            { name: 'KTB', count: 1 },
          ],
        },
        {
          month: 'Jan',
          feedback_categories: [
            { name: 'CB', count: 1 },
            { name: 'KK', count: 1 },
            { name: 'NP', count: 2 },
            { name: 'CR', count: 1 },
            { name: 'LB', count: 1 },
            { name: 'SS', count: 2 },
            { name: 'SY', count: 2 },
            { name: 'SH', count: 1 },
            { name: 'SAN', count: 1 },
          ],
        },
        {
          month: 'Feb',
          feedback_categories: [
            { name: 'KK', count: 1 },
            { name: 'RY', count: 1 },
            { name: 'NP', count: 1 },
            { name: 'RB', count: 1 },
            { name: 'LP', count: 2 },
            { name: 'PJ', count: 2 },
            { name: 'PR', count: 1 },
            { name: 'LB', count: 2 },
            { name: 'SS', count: 2 },
            { name: 'NY', count: 1 },
            { name: 'KJ', count: 2 },
            { name: 'MAS', count: 1 },
            { name: 'KTB', count: 1 },
          ],
        },
        {
          month: 'Mar',
          feedback_categories: [
            { name: 'NP', count: 2 },
            { name: 'RB', count: 3 },
            { name: 'NS', count: 2 },
            { name: 'PL', count: 1 },
            { name: 'SS', count: 1 },
            { name: 'PT', count: 1 },
            { name: 'SH', count: 1 },
            { name: 'SAN', count: 2 },
            { name: 'NHA', count: 1 },
            { name: 'KTB', count: 1 },
          ],
        },
        {
          month: 'Apr',
          feedback_categories: [
            { name: 'NP', count: 4 },
            { name: 'MD', count: 1 },
            { name: 'NA', count: 1 },
            { name: 'PN', count: 1 },
            { name: 'SS', count: 1 },
            { name: 'SY', count: 1 },
            { name: 'NR', count: 1 },
            { name: 'SAN', count: 1 },
          ],
        },
        {
          month: 'May',
          feedback_categories: [
            { name: 'NP', count: 1 },
            { name: 'RB', count: 3 },
            { name: 'NS', count: 1 },
            { name: 'SR', count: 1 },
            { name: 'PL', count: 1 },
            { name: 'PY', count: 1 },
            { name: 'LB', count: 1 },
            { name: 'PN', count: 1 },
            { name: 'SD', count: 1 },
            { name: 'SH', count: 1 },
            { name: 'AT', count: 1 },
            { name: 'FAN', count: 1 },
          ],
        },
        {
          month: 'Jun',
          feedback_categories: [
            { name: 'KK', count: 1 },
            { name: 'CB', count: 1 },
            { name: 'NP', count: 2 },
            { name: 'CR', count: 1 },
            { name: 'NA', count: 1 },
            { name: 'PY', count: 1 },
            { name: 'SS', count: 3 },
            { name: 'SY', count: 2 },
            { name: 'SH', count: 1 },
            { name: 'PU', count: 1 },
          ],
        },
        {
          month: 'Jul',
          feedback_categories: [
            { name: 'RY', count: 1 },
            { name: 'CB', count: 1 },
            { name: 'MS', count: 1 },
            { name: 'MD', count: 1 },
            { name: 'TR', count: 1 },
            { name: 'SS', count: 3 },
            { name: 'AY', count: 1 },
            { name: 'SY', count: 1 },
            { name: 'SH', count: 1 },
            { name: 'KCN', count: 1 },
            { name: 'PAN', count: 1 },
            { name: 'CPN', count: 1 },
          ],
        },
      ],
    };
  } catch (error) {
    console.error('Error fetching compliment categories data:', error);
    throw error;
  }
}

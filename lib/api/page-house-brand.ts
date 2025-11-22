import { PageHouseBrandResponse } from "@/types/api/page-house-brand";

const MOCK_DATA: PageHouseBrandResponse = [
  {
    "brand": "Verno",
    "percentage": 61
  },
  {
    "brand": "ELON",
    "percentage": 30
  },
  {
    "brand": "The Magnet",
    "percentage": 4
  },
  {
    "brand": "โซล่าเซลล์ ELON",
    "percentage": 3
  },
  {
    "brand": "SENIX THAILAND",
    "percentage": 2
  }
];

export const getPageHouseBrandData = async (): Promise<PageHouseBrandResponse> => {
  // ---------------------------------------------------------------------------
  // TODO: Uncomment the following lines to use the real API
  // ---------------------------------------------------------------------------
  /*
  try {
    const response = await fetch('/api/house-brand/market-share'); // Replace with your actual API endpoint
    if (!response.ok) {
      throw new Error('Failed to fetch data');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching house brand data:', error);
    throw error;
  }
  */
  // ---------------------------------------------------------------------------

  // Simulate API delay for development
  await new Promise((resolve) => setTimeout(resolve, 500));
  return MOCK_DATA;
};

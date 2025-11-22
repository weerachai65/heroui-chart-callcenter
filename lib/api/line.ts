import { LineData } from "@/types/api/line";

// Static data for now (will be replaced with API call later)
const lineStaticData: LineData[] = [
  {
    month: "Jul-24",
    inMessages: 29984,
    outMessages: 31623,
    activeThreads: 9606,
    portionInMsg: 48.67,
    portionOutMsg: 51.33,
  },
  {
    month: "Aug-24",
    inMessages: 29161,
    outMessages: 31006,
    activeThreads: 9441,
    portionInMsg: 48.47,
    portionOutMsg: 51.53,
  },
  {
    month: "Sep-24",
    inMessages: 27689,
    outMessages: 30272,
    activeThreads: 9184,
    portionInMsg: 47.77,
    portionOutMsg: 52.23,
  },
  {
    month: "Oct-24",
    inMessages: 26362,
    outMessages: 28592,
    activeThreads: 8643,
    portionInMsg: 47.97,
    portionOutMsg: 52.03,
  },
  {
    month: "Nov-24",
    inMessages: 24253,
    outMessages: 24786,
    activeThreads: 7768,
    portionInMsg: 49.46,
    portionOutMsg: 50.54,
  },
  {
    month: "Dec-24",
    inMessages: 24324,
    outMessages: 24482,
    activeThreads: 7786,
    portionInMsg: 49.84,
    portionOutMsg: 50.16,
  },
  {
    month: "Jan-25",
    inMessages: 22132,
    outMessages: 21875,
    activeThreads: 7495,
    portionInMsg: 50.29,
    portionOutMsg: 49.71,
  },
  {
    month: "Feb-25",
    inMessages: 20233,
    outMessages: 21946,
    activeThreads: 6585,
    portionInMsg: 52.03,
    portionOutMsg: 47.97,
  },
  {
    month: "Mar-25",
    inMessages: 20928,
    outMessages: 21582,
    activeThreads: 6656,
    portionInMsg: 49.23,
    portionOutMsg: 50.77,
  },
  {
    month: "Apr-25",
    inMessages: 23142,
    outMessages: 23405,
    activeThreads: 7351,
    portionInMsg: 49.72,
    portionOutMsg: 50.28,
  },
  {
    month: "May-25",
    inMessages: 23494,
    outMessages: 23827,
    activeThreads: 7510,
    portionInMsg: 49.65,
    portionOutMsg: 50.35,
  },
  {
    month: "Jun-25",
    inMessages: 22764,
    outMessages: 24921,
    activeThreads: 7151,
    portionInMsg: 47.74,
    portionOutMsg: 52.26,
  },
  {
    month: "Jul-25",
    inMessages: 22472,
    outMessages: 23845,
    activeThreads: 6807,
    portionInMsg: 48.52,
    portionOutMsg: 51.48,
  },
];

export async function getLineData(): Promise<LineData[]> {
  // ---------------------------------------------------------------------------
  // TODO: Uncomment the following lines to use the real API
  // ---------------------------------------------------------------------------
  /*
  try {
    const response = await fetch('/api/line/data'); // Replace with your actual API endpoint
    if (!response.ok) {
      throw new Error('Failed to fetch Line data');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching Line data:', error);
    throw error;
  }
  */
  // ---------------------------------------------------------------------------

  // Simulate async operation for development
  return Promise.resolve(lineStaticData);
}

export { lineStaticData };

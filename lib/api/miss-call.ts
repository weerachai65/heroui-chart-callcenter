import { MissCallRecord, MissCallHeatmapRow, MissCallWeeklyData, MissCallHourlyData } from "@/types/api/miss-call";

// ============================================
// MISS CALL RECORDS API
// ============================================

// Static data for Miss Call table (will be replaced with real API)
const missCallStaticData: MissCallRecord[] = [
  { id: 1, phoneNumber: "0610194555", status: "operator 6", missedDate: "14/7/2025", missedTime: "17.30" },
  { id: 2, phoneNumber: "0828536680", status: "NoAnswer", missedDate: "1/7/2025", missedTime: "19.14" },
  { id: 3, phoneNumber: "0889206429", status: "ติดต่อกลับแล้ว", missedDate: "3/7/2025", missedTime: "19.01" },
  { id: 4, phoneNumber: "0628039239", status: "ติดต่อกลับแล้ว", missedDate: "3/7/2025", missedTime: "19.01" },
  { id: 5, phoneNumber: "0652409886", status: "operator 8", missedDate: "3/7/2025", missedTime: "19.01" },
  { id: 6, phoneNumber: "0817113110", status: "NoAnswer", missedDate: "7/7/2025", missedTime: "20.01" },
  { id: 7, phoneNumber: "0932257698", status: "ติดต่อกลับแล้ว", missedDate: "10/7/2025", missedTime: "23.01" },
  { id: 8, phoneNumber: "0979995255", status: "NoAnswer", missedDate: "13/7/2025", missedTime: "19.01" },
  { id: 9, phoneNumber: "0942610304", status: "ติดต่อกลับแล้ว", missedDate: "17/7/2025", missedTime: "19.01" },
  { id: 10, phoneNumber: "0647741787", status: "NoAnswer", missedDate: "22/7/2025", missedTime: "13.01" },
  { id: 11, phoneNumber: "0863983264", status: "ติดต่อกลับแล้ว", missedDate: "25/7/2025", missedTime: "18.01" },
  { id: 12, phoneNumber: "0622010377", status: "operator 3", missedDate: "25/7/2025", missedTime: "18.01" },
  { id: 13, phoneNumber: "028124661", status: "NoAnswer", missedDate: "26/7/2025", missedTime: "12.53" },
];

/**
 * Get miss call records
 * @returns Promise<MissCallRecord[]>
 * 
 * TODO: Replace with real API call
 * Example:
 * const response = await fetch('/api/miss-call');
 * return response.json();
 */
export async function getMissCallData(): Promise<MissCallRecord[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // TODO: Replace with real API call
  // const response = await fetch('/api/miss-call/records');
  // if (!response.ok) throw new Error('Failed to fetch miss call data');
  // return response.json();
  
  return missCallStaticData;
}

// ============================================
// HEATMAP DATA API
// ============================================

// Static heatmap data - Call center จำนวนลูกค้าทั้งหมดติดต่อเข้ามาในแต่ละวันของสัปดาห์
const missCallHeatmapStaticData = {
  months: [
    "Jul-24", "Aug-24", "Sep-24", "Oct-24", "Nov-24", "Dec-24", 
    "Jan-25", "Feb-25", "Mar-25", "Apr-25", "May-25", "Jun-25", 
    "Jul-25", "รวมเดือนทั้งหมด"
  ],
  columns: [
    "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์", "อาทิตย์", "รวมเดือนทั้งหมด"
  ],
  rawData: [
    [396, 411, 408, 292, 342, 228, 168, 2245],
    [240, 335, 386, 386, 391, 284, 174, 2196],
    [423, 324, 355, 325, 275, 293, 174, 2169],
    [306, 475, 359, 429, 330, 274, 174, 2347],
    [369, 389, 385, 325, 375, 310, 168, 2321],
    [362, 416, 337, 302, 328, 253, 253, 2251],
    [312, 267, 322, 412, 342, 195, 164, 2014],
    [316, 345, 324, 322, 311, 226, 200, 2044],
    [371, 263, 299, 295, 284, 310, 196, 2018],
    [256, 366, 383, 297, 256, 279, 172, 2009],
    [277, 317, 338, 395, 384, 315, 169, 2195],
    [263, 208, 219, 236, 222, 181, 137, 1466],
    [193, 260, 302, 277, 213, 160, 124, 1529],
    [4084, 4376, 4417, 4293, 4053, 3308, 2273, 53608],
  ],
};

/**
 * Get heatmap data for miss call statistics
 * @returns { data: MissCallHeatmapRow[], columns: string[] }
 * 
 * TODO: Replace with real API call
 * Example:
 * const response = await fetch('/api/miss-call/heatmap');
 * return response.json();
 */
export function getMissCallHeatmapData(): { data: MissCallHeatmapRow[]; columns: string[] } {
  const { months, columns, rawData } = missCallHeatmapStaticData;
  
  // Transform raw data into structured format
  const data: MissCallHeatmapRow[] = months.map((month, index) => {
    const row: MissCallHeatmapRow = { month };
    rawData[index].forEach((value, colIndex) => {
      row[columns[colIndex]] = value;
    });
    return row;
  });

  return { data, columns };
}

/**
 * Get heatmap data (async version for future API integration)
 * @returns Promise<{ data: MissCallHeatmapRow[], columns: string[] }>
 */
export async function getMissCallHeatmapDataAsync(): Promise<{ data: MissCallHeatmapRow[]; columns: string[] }> {
  // TODO: Replace with real API call
  // const response = await fetch('/api/miss-call/heatmap');
  // if (!response.ok) throw new Error('Failed to fetch heatmap data');
  // return response.json();
  
  return getMissCallHeatmapData();
}

// ============================================
// WEEKLY CHART DATA API
// ============================================

// Static weekly data - การรับสายแต่ละวันของสัปดาห์
const missCallWeeklyStaticData = [
  { day: "จันทร์", count: 231 },
  { day: "อังคาร", count: 306 },
  { day: "พุธ", count: 317 },
  { day: "พฤหัสบดี", count: 296 },
  { day: "ศุกร์", count: 242 },
  { day: "เสาร์", count: 176 },
  { day: "อาทิตย์", count: 134 },
];

/**
 * Get weekly call data
 * @returns MissCallWeeklyData[]
 * 
 * TODO: Replace with real API call
 * Example:
 * const response = await fetch('/api/miss-call/weekly');
 * return response.json();
 */
export function getMissCallWeeklyData() {
  return missCallWeeklyStaticData;
}

/**
 * Get weekly call data (async version for future API integration)
 * @returns Promise<MissCallWeeklyData[]>
 */
export async function getMissCallWeeklyDataAsync() {
  // TODO: Replace with real API call
  // const response = await fetch('/api/miss-call/weekly');
  // if (!response.ok) throw new Error('Failed to fetch weekly data');
  // return response.json();
  
  return getMissCallWeeklyData();
}

// ============================================
// HOURLY CHART DATA API
// ============================================

// Static hourly data - การรับสายตามช่วงเวลา
const missCallHourlyStaticData = [
  { hour: "08.00", count: 59 },
  { hour: "09.00", count: 175 },
  { hour: "10.00", count: 214 },
  { hour: "11.00", count: 201 },
  { hour: "12.00", count: 154 },
  { hour: "13.00", count: 209 },
  { hour: "14.00", count: 239 },
  { hour: "15.00", count: 185 },
  { hour: "16.00", count: 149 },
  { hour: "17.00", count: 113 },
  { hour: "18.00", count: 70 },
  { hour: "19.00", count: 40 },
  { hour: "20.00", count: 17 },
  { hour: "21.00", count: 15 },
  { hour: "22.00", count: 6 },
  { hour: "23.00", count: 7 },
];

/**
 * Get hourly call data
 * @returns MissCallHourlyData[]
 * 
 * TODO: Replace with real API call
 * Example:
 * const response = await fetch('/api/miss-call/hourly');
 * return response.json();
 */
export function getMissCallHourlyData() {
  return missCallHourlyStaticData;
}

/**
 * Get hourly call data (async version for future API integration)
 * @returns Promise<MissCallHourlyData[]>
 */
export async function getMissCallHourlyDataAsync() {
  // TODO: Replace with real API call
  // const response = await fetch('/api/miss-call/hourly');
  // if (!response.ok) throw new Error('Failed to fetch hourly data');
  // return response.json();
  
  return getMissCallHourlyData();
}

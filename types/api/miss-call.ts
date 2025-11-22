export interface MissCallRecord {
  id: number;
  phoneNumber: string;
  status: string;
  missedDate: string;
  missedTime: string;
}

export interface MissCallStats {
  total: number;
  noAnswer: number;
  contactedBack: number;
  operator: number;
}

export interface MissCallHeatmapRow {
  month: string;
  [key: string]: string | number;
}

export interface MissCallWeeklyData {
  day: string;
  count: number;
}

export interface MissCallHourlyData {
  hour: string;
  count: number;
}

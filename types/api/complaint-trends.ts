export interface ComplaintTrendData {
  month: string;
  complaints: number;
  cumulativeWeek: number;
}

export interface ComplaintTrendsResponse {
  data: ComplaintTrendData[];
  total: number;
}

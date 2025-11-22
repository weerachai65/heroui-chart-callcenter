export interface MonthlyComplaintData {
  branch: string;
  complaints: number;
}

export interface MonthlyComplaintsResponse {
  data: MonthlyComplaintData[];
  total: number;
}

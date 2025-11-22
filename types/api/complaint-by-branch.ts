export interface ComplaintByBranchData {
  branch: string;
  complaints: number;
  level: number;
}

export interface ComplaintByBranchResponse {
  data: ComplaintByBranchData[];
  total: number;
}

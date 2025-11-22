export interface FacebookData {
  month: string;
  newCustomers: number;
  responseRate: number;
  responseTime: number;
}

export interface FacebookStats {
  totalNewCustomers: number;
  avgResponseRate: number;
  avgResponseTime: number;
  avgMonthlyNewCustomers: number;
}

export interface LineData {
  month: string;
  inMessages: number;
  outMessages: number;
  activeThreads: number;
  portionInMsg: number;
  portionOutMsg: number;
}

export interface LineStats {
  totalInMessages: number;
  totalOutMessages: number;
  totalActiveThreads: number;
  totalGrandMessages: number;
  avgMonthlyInMessages: number;
  avgPortionInMsg: number;
}

export interface ComplaintsData {
  month: string;
  resolved: number;
  unresolved: number;
  resolvePercentage: number;
}

export interface ComplaintsStats {
  totalResolved: number;
  totalUnresolved: number;
  avgResolvePercentage: number;
  totalComplaints: number;
}

export interface CallCenterMonthlyData {
  month: string;
  totalCalls: number;
  answeredCalls: number;
  missedCalls: number;
  busyCalls: number;
  callerDropCalls: number;
  failCalls: number;
  avgCallDuration: number; // in seconds
  avgWaitTime: number; // in seconds
}

export interface CallCenterOverviewStats {
  totalCalls: number;
  totalAnswered: number;
  totalMissed: number;
  avgAnswerRate: number; // percentage
  avgCallDuration: number;
  avgWaitTime: number;
}

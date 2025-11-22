export interface CallStatusData {
  status: string;
  count: number;
  percentage: number;
}

export interface CallNoAnswerBreakdown {
  key: string;
  label: string;
  value: number;
  pct: number;
}

export interface CallCenterStats {
  answered: number;
  noAnswer: number;
  totalCalls: number;
  answerPercentage: number;
  noAnswerPercentage: number;
}

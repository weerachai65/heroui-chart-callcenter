export interface ComplimentData {
  month: string;
  value: number;
}

export interface ComplimentResponse {
  data: ComplimentData[];
  total: number;
}

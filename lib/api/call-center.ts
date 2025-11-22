import { CallStatusData, CallNoAnswerBreakdown } from "@/types/api/call-center";

// Static data for now (will be replaced with API call later)
export const callStatusStaticData: CallStatusData[] = [
  {
    status: "รับสาย (Answer)",
    count: 1247,
    percentage: 73.4,
  },
  {
    status: "ไม่รับสาย (NoAnswer)",
    count: 452,
    percentage: 26.6,
  },
  {
    status: "รวมทั้งหมด",
    count: 1699,
    percentage: 100,
  },
];

export const callNoAnswerBreakdownData: CallNoAnswerBreakdown[] = [
  { key: "NoAnswer", label: "ไม่รับสาย (NoAnswer)", value: 13, pct: 2.88 },
  { key: "Fail", label: "ติดต่อไม่สำเร็จ (Fail)", value: 0, pct: 0.0 },
  { key: "CallerDropCall", label: "ต้นทางยกเลิกสาย (Caller-Drop-Call)", value: 107, pct: 23.67 },
  { key: "Busy", label: "สายไม่ว่าง (Busy)", value: 332, pct: 73.45 },
];

export async function getCallStatusData(): Promise<CallStatusData[]> {
  return Promise.resolve(callStatusStaticData);
}

export async function getCallNoAnswerBreakdown(): Promise<CallNoAnswerBreakdown[]> {
  return Promise.resolve(callNoAnswerBreakdownData);
}

"use client";

import { Card } from "@heroui/card";
import { useCallStatusData } from "@/lib/hooks/useCallStatusData";

export default function CallStatusBreakdown() {
  const { breakdown, loading } = useCallStatusData();

  const total = breakdown.reduce((s, r) => s + r.value, 0);

  if (loading) {
    return (
      <Card className="mt-4 w-full" radius="lg">
        <div className="p-6">
          <p className="text-default-500">กำลังโหลดข้อมูล...</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="mt-4 w-full" radius="lg">
      <div className="p-6">
        <h4 className="mb-3 text-lg font-medium">รายละเอียด สายที่ไม่รับ (NoAnswer)</h4>
        <div className="flex flex-col gap-2">
          {breakdown.map((row) => (
            <div
              key={row.key}
              className="flex items-center justify-between border-b border-default-200 py-2"
            >
              <div className="text-sm text-default-600">{row.label}</div>
              <div className="text-sm font-medium">
                {row.value.toLocaleString()} สาย &nbsp;({row.pct.toFixed(2)}%)
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between pt-2">
            <div className="text-sm font-medium">รวม (สายที่ไม่รับ)</div>
            <div className="text-sm font-medium">{total.toLocaleString()} สาย (100.00%)</div>
          </div>
        </div>
      </div>
    </Card>
  );
}

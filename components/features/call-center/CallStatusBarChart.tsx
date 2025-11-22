"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import ChartWrapper from "@/components/shared/charts/ChartWrapper";
import { mergeChartOptions, CHART_PRESETS } from "@/lib/constants/chart-config";
import { useCallStatusData } from "@/lib/hooks/useCallStatusData";
import { ApexOptions } from "apexcharts";

export default function CallStatusBarChart() {
  const { breakdown, loading, error } = useCallStatusData();

  const total = useMemo(() => breakdown.reduce((s, r) => s + r.value, 0), [breakdown]);

  const chartOptions = useMemo<ApexOptions>(() => {
    return mergeChartOptions({
      ...CHART_PRESETS.bar(360),
      series: [
        {
          name: "จำนวน (สาย)",
          data: breakdown.map((r) => r.value),
        },
      ],
      plotOptions: {
        bar: {
          borderRadius: 8,
          dataLabels: { position: "top" },
        },
      },
      dataLabels: {
        enabled: true,
        formatter: function (val: number, opts: any) {
          const idx = opts?.dataPointIndex ?? 0;
          const pct = total > 0 ? ((breakdown[idx].value / total) * 100).toFixed(2) : "0.00";
          return `${val.toLocaleString()}\n(${pct}%)`;
        },
        offsetY: -6,
        style: { fontSize: "12px", colors: ["#304758"] },
      },
      xaxis: {
        categories: breakdown.map((r) => r.label),
        labels: { style: { fontSize: "12px" } },
      },
      yaxis: {
        title: { text: "จำนวน (สาย)" },
      },
      tooltip: {
        y: {
          formatter: function (val: number, opts: any) {
            const idx = opts?.dataPointIndex ?? 0;
            const pct = total > 0 ? ((breakdown[idx].value / total) * 100).toFixed(2) : "0.00";
            return `${val.toLocaleString()} สาย (${pct}%)`;
          },
        },
      },
    });
  }, [breakdown, total]);

  if (loading) {
    return (
      <div className="flex h-[360px] items-center justify-center">
        <p className="text-default-500">กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[360px] items-center justify-center">
        <p className="text-danger">เกิดข้อผิดพลาด: {error.message}</p>
      </div>
    );
  }

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">สรุปสาเหตุของสายที่ไม่รับ</h3>
        <ChartWrapper options={chartOptions} series={chartOptions.series} type="bar" height={360} />
      </div>
    </Card>
  );
}

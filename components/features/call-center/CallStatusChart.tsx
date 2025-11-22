"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import ChartWrapper from "@/components/shared/charts/ChartWrapper";
import { mergeChartOptions, CHART_PRESETS } from "@/lib/constants/chart-config";
import { useCallStatusData } from "@/lib/hooks/useCallStatusData";
import { ApexOptions } from "apexcharts";

export default function CallStatusChart() {
  const { data, loading, error } = useCallStatusData();

  const chartOptions = useMemo<ApexOptions>(() => {
    return mergeChartOptions({
      ...CHART_PRESETS.donut(380),
      series: data.map((item) => item.count),
      labels: data.map((item) => item.status),
      tooltip: {
        y: {
          formatter: function (value: number) {
            const item = data.find((d) => d.count === value);
            const percentage = item ? item.percentage.toFixed(2) + "%" : "";
            return `${value.toLocaleString()} สาย (${percentage})`;
          },
        },
      },
    });
  }, [data]);

  if (loading) {
    return (
      <div className="flex h-[380px] items-center justify-center">
        <p className="text-default-500">กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[380px] items-center justify-center">
        <p className="text-danger">เกิดข้อผิดพลาด: {error.message}</p>
      </div>
    );
  }

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-8 text-xl font-semibold text-center">Call Status Distribution</h3>
        <div className="flex items-center justify-center mt-4">
          <ChartWrapper options={chartOptions} series={chartOptions.series} type="pie" width={380} />
        </div>
      </div>
    </Card>
  );
}

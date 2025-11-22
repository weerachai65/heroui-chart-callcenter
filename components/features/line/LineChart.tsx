"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import ChartWrapper from "@/components/shared/charts/ChartWrapper";
import { mergeChartOptions, CHART_COLORS } from "@/lib/constants/chart-config";
import { useLineData } from "@/lib/hooks/useLineData";
import { ApexOptions } from "apexcharts";

export default function LineChart() {
  const { data, loading, error } = useLineData();

  const chartOptions = useMemo<ApexOptions>(() => {
    return mergeChartOptions({
      series: [
        {
          name: "Line : inMessages",
          type: "column",
          data: data.map((item) => item.inMessages),
        },
        {
          name: "Line : outMessages",
          type: "column",
          data: data.map((item) => item.outMessages),
        },
        {
          name: "Line : activeThreads",
          type: "line",
          data: data.map((item) => item.activeThreads),
        },
      ],
      chart: {
        height: 350,
        type: "line",
        stacked: false,
      },
      colors: [CHART_COLORS.line, "#A5D6A7", "#4FC3F7"],
      stroke: {
        width: [0, 0, 3],
      },
      plotOptions: {
        bar: {
          columnWidth: "60%",
        },
      },
      dataLabels: {
        enabled: true,
        enabledOnSeries: [0, 1, 2],
        formatter: function (value: number) {
          return value.toLocaleString();
        },
        style: {
          fontSize: "10px",
          colors: ["#304758"],
        },
        background: {
          enabled: true,
          foreColor: "#fff",
          borderRadius: 2,
          padding: 4,
          opacity: 0.8,
        },
      },
      xaxis: {
        categories: data.map((item) => item.month),
      },
      yaxis: [
        {
          axisTicks: { show: true },
          axisBorder: { show: true },
          title: {
            text: "จำนวน (ครั้ง)",
            style: { color: "#888" },
          },
          labels: {
            formatter: function (value: number) {
              return value.toLocaleString();
            },
            style: { colors: "#888" },
          },
        },
      ],
      tooltip: {
        shared: false,
        intersect: true,
        y: {
          formatter: function (value: number, { seriesIndex, w }: { seriesIndex: number; w: any }) {
            const seriesName = w.globals.seriesNames[seriesIndex];
            if (seriesName.includes("Portion")) {
              return value.toFixed(2) + "%";
            }
            return value.toLocaleString() + " ครั้ง";
          },
        },
      },
    });
  }, [data]);

  if (loading) {
    return (
      <div className="flex h-[350px] items-center justify-center">
        <p className="text-default-500">กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[350px] items-center justify-center">
        <p className="text-danger">เกิดข้อผิดพลาด: {error.message}</p>
      </div>
    );
  }

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">LINE Official Account - Monthly Report</h3>
        <ChartWrapper options={chartOptions} series={chartOptions.series} height={350} />
      </div>
    </Card>
  );
}

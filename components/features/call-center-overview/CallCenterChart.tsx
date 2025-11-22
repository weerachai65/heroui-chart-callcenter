"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import ChartWrapper from "@/components/shared/charts/ChartWrapper";
import { mergeChartOptions, CHART_COLORS } from "@/lib/constants/chart-config";
import { useCallCenterData } from "@/lib/hooks/useCallCenterData";
import { ApexOptions } from "apexcharts";

export default function CallCenterChart() {
  const { data, loading, error } = useCallCenterData();

  const chartOptions = useMemo<ApexOptions>(() => {
    return mergeChartOptions({
      series: [
        {
          name: "รับสายสำเร็จ (Answered)",
          type: "column",
          data: data.map((item) => item.answeredCalls),
        },
        {
          name: "ไม่รับสาย (No Answer)",
          type: "column",
          data: data.map((item) => item.missedCalls),
        },
        {
          name: "สายไม่ว่าง (Busy)",
          type: "column",
          data: data.map((item) => item.busyCalls),
        },
        {
          name: "ต้นทางยกเลิกสาย (Caller-Drop)",
          type: "column",
          data: data.map((item) => item.callerDropCalls),
        },
        {
          name: "ติดต่อไม่สำเร็จ (Fail)",
          type: "column",
          data: data.map((item) => item.failCalls),
        },
        {
          name: "รวมทั้งหมด (Total)",
          type: "line",
          data: data.map((item) => item.totalCalls),
        },
      ],
      chart: {
        height: 450,
        type: "line",
        stacked: false,
      },
      colors: ["#66BB6A", "#EF5350", "#FFA726", "#AB47BC", "#FF7043", CHART_COLORS.primary],
      stroke: {
        width: [0, 0, 0, 0, 0, 3],
      },
      plotOptions: {
        bar: {
          columnWidth: "70%",
        },
      },
      dataLabels: {
        enabled: true,
        enabledOnSeries: [0, 1, 2, 3, 4, 5],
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
            text: "จำนวนสาย",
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
      legend: {
        position: "bottom",
        horizontalAlign: "center",
      },
      tooltip: {
        shared: false,
        intersect: true,
        y: {
          formatter: function (value: number) {
            return value.toLocaleString() + " สาย";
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
        <h3 className="mb-4 text-xl font-semibold">Call Center - Monthly Overview</h3>
        <ChartWrapper options={chartOptions} series={chartOptions.series} height={450} />
      </div>
    </Card>
  );
}

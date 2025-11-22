"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import ChartWrapper from "@/components/shared/charts/ChartWrapper";
import { mergeChartOptions, CHART_COLORS } from "@/lib/constants/chart-config";
import { useFacebookData } from "@/lib/hooks/useFacebookData";
import { ApexOptions } from "apexcharts";

export default function FacebookChart() {
  const { data, loading, error } = useFacebookData();

  const chartOptions = useMemo<ApexOptions>(() => {
    return mergeChartOptions({
      series: [
        {
          name: "Facebook : ลูกค้าใหม่",
          type: "column",
          data: data.map((item) => item.newCustomers),
        },
        {
          name: "Facebook : % อัตราการตอบกลับ",
          type: "line",
          data: data.map((item) => item.responseRate),
        },
      ],
      chart: {
        height: 350,
        type: "line",
      },
      stroke: {
        width: [0, 4],
      },
      dataLabels: {
        enabled: true,
        enabledOnSeries: [1],
        
      },
      
      labels: data.map((item) => item.month),
      yaxis: [
        {
          title: {
            text: "ลูกค้าใหม่",
          },
          labels: {
            formatter: function (value: number) {
              return value.toLocaleString();
            },
          },
        },
        {
          opposite: true,
          title: {
            text: "% อัตราการตอบกลับ",
          },
          labels: {
            formatter: function (value: number) {
              return value.toFixed(0) + "%";
            },
          },
        },
      ],
      tooltip: {
        shared: false,
        intersect: true,
        y: {
          formatter: function (value: number, { seriesIndex }: { seriesIndex: number }) {
            if (seriesIndex === 1) {
              return value.toFixed(0) + "%";
            }
            return value.toLocaleString() + " คน";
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
        <h3 className="mb-4 text-xl font-semibold">Facebook Marketing - Monthly Report</h3>
        <ChartWrapper options={chartOptions} series={chartOptions.series} height={350} />
      </div>
    </Card>
  );
}

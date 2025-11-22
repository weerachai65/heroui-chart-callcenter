"use client";

import { useMemo } from "react";
import dynamic from "next/dynamic";
import { Card } from "@heroui/card";
import { mergeChartOptions } from "@/lib/constants/chart-config";
import { getMissCallHourlyData } from "@/lib/api/miss-call";
import type { ApexOptions } from "apexcharts";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export default function MissCallHourlyChart() {
  const { series, options } = useMemo(() => {
    const hourlyData = getMissCallHourlyData();
    const categories = hourlyData.map((item) => item.hour);
    const data = hourlyData.map((item) => item.count);

    const chartOptions: ApexOptions = mergeChartOptions({
      chart: {
        type: "bar",
        toolbar: {
          show: false,
        },
      },
      plotOptions: {
        bar: {
          borderRadius: 10,
          dataLabels: {
            position: "top",
          },
        },
      },
      dataLabels: {
        enabled: true,
        formatter: function (val) {
          return val.toString();
        },
        offsetY: -20,
        style: {
          fontSize: "14px",
          fontWeight: "600",
          colors: ["#1F2937"],
        },
      },
      xaxis: {
        categories: categories,
        position: "bottom",
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        crosshairs: {
          fill: {
            type: "gradient",
            gradient: {
              colorFrom: "#D8E3F0",
              colorTo: "#BED1E6",
              stops: [0, 100],
              opacityFrom: 0.4,
              opacityTo: 0.5,
            },
          },
        },
        tooltip: {
          enabled: true,
        },
      },
      yaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          show: false,
        },
      },
      title: {
        text: "การรับสายตามช่วงเวลา",
        floating: false,
        offsetY: 0,
        align: "center",
        style: {
          color: "#111827",
          fontSize: "18px",
          fontWeight: "700",
        },
      },
      colors: ["#10B981"],
      tooltip: {
        y: {
          formatter: function (val) {
            return val + " สาย";
          },
        },
      },
      grid: {
        borderColor: "#E5E7EB",
      },
    });

    const chartSeries = [
      {
        name: "จำนวนสาย",
        data: data,
      },
    ];

    return {
      series: chartSeries,
      options: chartOptions,
    };
  }, []);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">การรับสายตามช่วงเวลา</h3>
        <div className="h-[400px]">
          <ReactApexChart options={options} series={series} type="bar" height={350} />
        </div>
      </div>
    </Card>
  );
}

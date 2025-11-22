"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import ChartWrapper from "@/components/shared/charts/ChartWrapper";
import { mergeChartOptions, CHART_COLORS } from "@/lib/constants/chart-config";
import { useComplaintsData } from "@/lib/hooks/useComplaintsData";
import { ApexOptions } from "apexcharts";

export default function ComplaintsChart() {
  const { data, loading, error } = useComplaintsData();

  const series = useMemo(() => [
    {
      name: "ปิดเคส",
      data: data.map((item) => item.resolved),
    },
    {
      name: "ไม่ปิดเคส",
      data: data.map((item) => item.unresolved),
    },
    {
      name: "% การปิดเคส",
      data: data.map((item) => item.resolvePercentage),
    },
  ], [data]);

  const chartOptions = useMemo<ApexOptions>(() => {
    return mergeChartOptions({
      chart: {
        height: 400,
        type: "bar",
      },
      plotOptions: {
        bar: {
          borderRadius: 10,
          columnWidth: "50%",
        },
      },
      dataLabels: {
        enabled: true,
        formatter: function (val: number, opts: any) {
          const seriesIndex = opts.seriesIndex;
          if (seriesIndex === 2) {
            return val + "%";
          }
          return val.toLocaleString();
        },
        offsetY: -5,
        style: {
          fontSize: "11px",
          colors: ["#304758"],
          fontWeight: "600",
        },
        background: {
          enabled: true,
          foreColor: "#fff",
          borderRadius: 2,
          padding: 3,
          opacity: 0.8,
        },
      },
      stroke: {
        width: 0,
      },
      grid: {
        row: {
          colors: ["#fff", "#f2f2f2"],
        },
      },
      xaxis: {
        categories: data.map((item) => item.month),
        labels: {
          rotate: -45,
        },
        tickPlacement: "on",
      },
      yaxis: {
        title: {
          text: "จำนวนเคส",
        },
      },
      colors: ["#66BB6A", "#EF5350", "#29B6F6"],
      fill: {
        type: "gradient",
        gradient: {
          shade: "light",
          type: "horizontal",
          shadeIntensity: 0.25,
          gradientToColors: undefined,
          inverseColors: true,
          opacityFrom: 0.85,
          opacityTo: 0.85,
          stops: [50, 0, 100],
        },
      },
      legend: {
        show: true,
        position: "bottom",
        horizontalAlign: "center",
        fontSize: "14px",
        markers: {
          size: 8,
          offsetX: -5,
        },
        itemMargin: {
          horizontal: 15,
          vertical: 10,
        },
      },
      tooltip: {
        y: {
          formatter: function (val: number) {
            return val.toLocaleString() + " เคส";
          },
        },
      },
    });
  }, [data]);

  if (loading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <p className="text-default-500">กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <p className="text-danger">เกิดข้อผิดพลาด: {error.message}</p>
      </div>
    );
  }

  console.log("Rendering chart with series:", series);
  console.log("Chart options:", chartOptions);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">Recap case complaints from customers</h3>
        <ChartWrapper options={chartOptions} series={series} type="bar" height={400} />
      </div>
    </Card>
  );
}

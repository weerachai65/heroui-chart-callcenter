import { ApexOptions } from "apexcharts";

// Base colors (consistent palette)
export const CHART_COLORS = {
  primary: "#3b82f6",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
  purple: "#8b5cf6",
  pink: "#ec4899",
  facebook: "#4267B2",
  line: "#66BB6A",
};

export const CHART_PALETTE = Object.values(CHART_COLORS);

// Base options ที่ใช้ทุก chart
export const BASE_CHART_OPTIONS: ApexOptions = {
  chart: {
    fontFamily: "inherit",
    toolbar: { show: false },
    zoom: { enabled: false },
  },
  legend: {
    position: "bottom",
    horizontalAlign: "center",
    floating: false,
    itemMargin: { horizontal: 14, vertical: 0 },
    markers: { 
      size: 6,
      offsetX: 0,
      offsetY: 0,
    },
    labels: { colors: "#555" },
  },
  xaxis: {
    tickPlacement: "on",
    labels: {
      rotate: 0,
      rotateAlways: false,
      hideOverlappingLabels: true,
      trim: true,
      offsetY: 0,
      style: { fontSize: "12px", colors: "#888" },
    },
  },
  yaxis: {
    labels: {
      style: { fontSize: "12px", colors: "#888" },
    },
  },
  colors: CHART_PALETTE,
  dataLabels: { enabled: false },
  stroke: { curve: "smooth", width: 2 },
  grid: {
    borderColor: "#e0e0e0",
  },
  tooltip: {
    theme: "light",
    x: { show: true },
  },
};

// Helper สำหรับ merge options
export function mergeChartOptions(custom: ApexOptions): ApexOptions {
  const merged: ApexOptions = {
    ...BASE_CHART_OPTIONS,
    ...custom,
  };

  // Deep merge nested objects
  if (custom.chart) {
    merged.chart = { ...BASE_CHART_OPTIONS.chart, ...custom.chart };
  }
  if (custom.xaxis) {
    merged.xaxis = { 
      ...BASE_CHART_OPTIONS.xaxis, 
      ...custom.xaxis,
      labels: { ...BASE_CHART_OPTIONS.xaxis?.labels, ...custom.xaxis.labels }
    };
  }
  if (custom.yaxis) {
    merged.yaxis = Array.isArray(custom.yaxis) ? custom.yaxis : { ...BASE_CHART_OPTIONS.yaxis, ...custom.yaxis };
  }
  if (custom.legend) {
    merged.legend = { ...BASE_CHART_OPTIONS.legend, ...custom.legend };
  }
  if (custom.tooltip) {
    merged.tooltip = { ...BASE_CHART_OPTIONS.tooltip, ...custom.tooltip };
  }

  return merged;
}

// Presets สำหรับ chart types ที่ใช้บ่อย
export const CHART_PRESETS = {
  line: (height = 350): ApexOptions => ({
    chart: { type: "line", height, stacked: false },
    stroke: { curve: "smooth", width: 3 },
  }),
  bar: (height = 350): ApexOptions => ({
    chart: { type: "bar", height },
    plotOptions: {
      bar: {
        borderRadius: 8,
        columnWidth: "60%",
        dataLabels: { position: "top" },
      },
    },
  }),
  donut: (height = 350): ApexOptions => ({
    chart: { type: "donut", height },
    legend: { position: "right" },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            total: {
              show: true,
              showAlways: true,
              fontSize: "18px",
              fontWeight: 600,
            },
          },
        },
      },
    },
  }),
};

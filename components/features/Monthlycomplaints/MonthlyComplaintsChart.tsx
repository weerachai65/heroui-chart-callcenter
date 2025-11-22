'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useMonthlyComplaintsData } from '@/lib/hooks/useMonthlyComplaintsData';
import { ApexOptions } from 'apexcharts';

const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

export function MonthlyComplaintsChart() {
  const { data, isLoading, error } = useMonthlyComplaintsData();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <p>กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <p className="text-red-500">เกิดข้อผิดพลาด: {error.message}</p>
      </div>
    );
  }

  const series = [
    {
      name: 'จำนวน',
      data: data.map((item) => item.complaints),
    },
  ];

  const options: ApexOptions = {
    chart: {
      height: 350,
      type: 'bar',
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        borderRadius: 10,
        dataLabels: {
          position: 'top',
        },
        columnWidth: '60%',
      },
    },
    dataLabels: {
      enabled: true,
      formatter: function (val) {
        return val.toString();
      },
      offsetY: -20,
      style: {
        fontSize: '12px',
        colors: ['#304758'],
      },
    },
    colors: ['#FF9B7F'],
    xaxis: {
      categories: data.map((item) => item.branch),
      position: 'bottom',
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        style: {
          fontSize: '12px',
        },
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
        show: true,
        formatter: function (val) {
          return val.toString();
        },
      },
      min: 0,
      max: Math.max(...data.map((item) => item.complaints)) + 1,
    },
    grid: {
      borderColor: '#f1f1f1',
    },
    tooltip: {
      enabled: true,
      y: {
        formatter: function (val) {
          return val + ' รายการ';
        },
      },
    },
  };

  return (
    <div className="w-full">
      <div id="chart">
        <ReactApexChart options={options} series={series} type="bar" height={350} />
      </div>
    </div>
  );
}

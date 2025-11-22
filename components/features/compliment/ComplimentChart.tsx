'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useComplimentData } from '@/lib/hooks/useComplimentData';
import { ApexOptions } from 'apexcharts';

const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

export function ComplimentChart() {
  const { data, isLoading, error } = useComplimentData();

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
      name: 'คำชม',
      data: data.map((item) => item.value),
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
    colors: ['#10B981'],
    xaxis: {
      categories: data.map((item) => item.month),
      position: 'top',
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      crosshairs: {
        fill: {
          type: 'gradient',
          gradient: {
            colorFrom: '#D8E3F0',
            colorTo: '#BED1E6',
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
        formatter: function (val) {
          return val.toString();
        },
      },
    },
    title: {
      text: 'Complaint ชื่นชมการบริการ',
      floating: true,
      offsetY: 330,
      align: 'center',
      style: {
        color: '#444',
      },
    },
    grid: {
      borderColor: '#f1f1f1',
    },
    tooltip: {
      enabled: true,
      y: {
        formatter: function (val) {
          return val + ' ครั้ง';
        },
      },
    },
  };

  return (
    <div>
      <div id="chart">
        <ReactApexChart options={options} series={series} type="bar" height={350} />
      </div>
      <div id="html-dist"></div>
    </div>
  );
}

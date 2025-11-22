'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useComplaintByBranchData } from '@/lib/hooks/useComplaintByBranchData';
import { ApexOptions } from 'apexcharts';

const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

export function ComplaintByBranchChart() {
  const { data, isLoading, error } = useComplaintByBranchData();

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
      name: 'จำนวนข้อร้องเรียน',
      data: data.map((item) => item.complaints),
    },
  ];

  const options: ApexOptions = {
    chart: {
      height: 400,
      type: 'bar',
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        borderRadius: 8,
        dataLabels: {
          position: 'top',
        },
        columnWidth: '85%',
      },
    },
    dataLabels: {
      enabled: true,
      formatter: function (val) {
        return val.toString();
      },
      offsetY: -20,
      style: {
        fontSize: '11px',
        colors: ['#304758'],
        fontWeight: 'bold',
      },
    },
    colors: ['#FF8C42'],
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
          fontSize: '10px',
        },
        rotate: 0,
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
      max: 16,
    },
    grid: {
      borderColor: '#f1f1f1',
      row: {
        colors: ['transparent'],
        opacity: 0.5,
      },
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
        <ReactApexChart options={options} series={series} type="bar" height={400} />
      </div>
    </div>
  );
}

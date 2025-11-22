'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useComplimentCategoriesData } from '@/lib/hooks/useComplimentCategoriesData';
import { ApexOptions } from 'apexcharts';

const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

export function ComplimentCategoriesChart() {
  const { data, isLoading, error } = useComplimentCategoriesData();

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

  // Get all unique categories
  const allCategories = new Set<string>();
  data.forEach((monthData) => {
    monthData.feedback_categories.forEach((cat) => {
      allCategories.add(cat.name);
    });
  });

  const categoryArray = Array.from(allCategories).sort();

  // Create series data for each category
  const series = categoryArray.map((categoryName) => ({
    name: categoryName,
    data: data.map((monthData) => {
      const category = monthData.feedback_categories.find((c) => c.name === categoryName);
      return category ? category.count : 0;
    }),
  }));

  const colors = [
    '#1E7C88',
    '#034B5D',
    '#A6522B',
    '#FC9D6F',
    '#E87A54',
    '#DA5E3C',
  ];

  const options: ApexOptions = {
    chart: {
      type: 'bar',
      height: 350,
      stacked: true,
      toolbar: {
        show: true,
      },
      zoom: {
        enabled: true,
      },
    },
    colors: colors,
    responsive: [
      {
        breakpoint: 480,
        options: {
          legend: {
            position: 'bottom',
            offsetX: -10,
            offsetY: 0,
          },
        },
      },
    ],
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 10,
        borderRadiusApplication: 'end',
        borderRadiusWhenStacked: 'last',
        dataLabels: {
          total: {
            enabled: true,
            style: {
              fontSize: '13px',
              fontWeight: 900,
            },
          },
        },
      },
    },
    xaxis: {
      categories: data.map((item) => item.month),
    },
    legend: {
      position: 'right',
      offsetY: 40,
    },
    fill: {
      opacity: 1,
    },
    tooltip: {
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

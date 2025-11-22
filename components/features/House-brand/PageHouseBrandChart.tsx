'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { ApexOptions } from 'apexcharts';
import { usePageHouseBrandData } from '@/lib/hooks/usePageHouseBrandData';

const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

export default function PageHouseBrandChart() {
  const { data, isLoading, error } = usePageHouseBrandData();

  if (isLoading) {
    return <div className="flex h-[400px] items-center justify-center">Loading...</div>;
  }

  if (error) {
    return <div className="flex h-[400px] items-center justify-center text-red-500">Error loading data</div>;
  }

  const series = data.map(item => item.percentage);
  const labels = data.map(item => item.brand);

  const options: ApexOptions = {
    chart: {
      width: 500,
      type: 'pie',
    },
    labels: labels,
    responsive: [{
      breakpoint: 480,
      options: {
        chart: {
          width: 200
        },
        legend: {
          position: 'bottom'
        }
      }
    }]
  };

  return (
    <div id="chart" className="flex justify-center">
      <ReactApexChart options={options} series={series} type="pie" width={500} />
    </div>
  );
}

'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { ApexOptions } from 'apexcharts';
import { useHouseBrandData } from '@/lib/hooks/useHouseBrandData';

const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

export default function HouseBrandChart() {
  const { data, isLoading, error } = useHouseBrandData();

  if (isLoading) {
    return <div className="flex h-[400px] items-center justify-center">Loading...</div>;
  }

  if (error) {
    return <div className="flex h-[400px] items-center justify-center text-red-500">Error loading data</div>;
  }

  const brands = ['The Magnet', 'Verno', 'ELON', 'ไซส์ลาเซลล์ ELON', 'SENIX THAILAND'];
  
  const series = brands.map(brand => ({
    name: brand,
    data: data.map(item => item[brand as keyof typeof item] as number)
  }));

  const options: ApexOptions = {
    chart: {
      type: 'bar',
      height: 350
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%',
        borderRadius: 5,
        borderRadiusApplication: 'end'
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        colors: ['#000000']
      }
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent']
    },
    xaxis: {
      categories: data.map(item => item.month),
    },
    yaxis: {
      title: {
        text: 'Units'
      }
    },
    fill: {
      opacity: 1
    },
    tooltip: {
      y: {
        formatter: function (val) {
          return val + " units"
        }
      }
    }
  };

  return (
    <div id="chart">
      <ReactApexChart options={options} series={series} type="bar" height={350} />
    </div>
  );
}

'use client';

import React from 'react';
import PageHeader from '@/components/shared/layout/PageHeader';
import HouseBrandChart from './HouseBrandChart';
import HouseBrandTable from './HouseBrandTable';

export default function HouseBrandView() {
  return (
    <section>
      <PageHeader
        title="House Brand Overview"
        subtitle="ภาพรวมยอดขายและข้อมูลสินค้า House Brand"
      />

      <div className="mt-6">
        <HouseBrandChart />
      </div>

      <div className="mt-6">
        <HouseBrandTable />
      </div>
    </section>
  );
}

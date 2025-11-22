'use client';

import React from 'react';
import PageHeader from '@/components/shared/layout/PageHeader';
import PageHouseBrandChart from './PageHouseBrandChart';
import PageHouseBrandTable from './PageHouseBrandTable';

export default function PageHouseBrandView() {
  return (
    <section>
      <PageHeader
        title="Page House Brand"
        subtitle="ส่วนแบ่งการตลาดของแบรนด์ House Brand"
      />

      <div className="mt-6">
        <PageHouseBrandChart />
      </div>

      <div className="mt-6">
        <PageHouseBrandTable />
      </div>
    </section>
  );
}

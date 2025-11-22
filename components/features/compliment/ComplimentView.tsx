"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import { ComplimentChart } from "./ComplimentChart";
import ComplimentTable from "./ComplimentTable";

export default function ComplimentView() {
  return (
    <section>
      <PageHeader
        title="Complaint ชื่นชมการบริการ"
        subtitle="สรุปคำชมรายเดือนจากลูกค้า"
      />

      <div className="mt-6">
        <ComplimentChart />
      </div>

      <div className="mt-6">
        <ComplimentTable />
      </div>
    </section>
  );
}

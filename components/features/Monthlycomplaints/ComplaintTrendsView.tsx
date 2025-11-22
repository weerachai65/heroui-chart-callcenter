"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import { ComplaintTrendsChart } from "./ComplaintTrendsChart";
import ComplaintTrendsTable from "./ComplaintTrendsTable";

export default function ComplaintTrendsView() {
  return (
    <section>
      <PageHeader
        title="Complaint ร้องเรียน"
        subtitle="แนวโน้มข้อร้องเรียนรายเดือน"
      />

      <div className="mt-6">
        <ComplaintTrendsChart />
      </div>

      <div className="mt-6">
        <ComplaintTrendsTable />
      </div>
    </section>
  );
}

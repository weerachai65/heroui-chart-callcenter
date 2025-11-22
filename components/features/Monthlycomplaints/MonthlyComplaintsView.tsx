"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import { MonthlyComplaintsChart } from "./MonthlyComplaintsChart";
import MonthlyComplaintsTable from "./MonthlyComplaintsTable";
import { useMonthlyComplaintsData } from "@/lib/hooks/useMonthlyComplaintsData";

export default function MonthlyComplaintsView() {
  const { data } = useMonthlyComplaintsData();

  const totalComplaints = data.reduce((sum, item) => sum + item.complaints, 0);

  return (
    <section>
      <PageHeader
        title="Monthly Complaints by Branch"
        subtitle="สรุปจำนวนข้อร้องเรียนรายเดือนแยกตามสาขา"
      />

      <div className="mt-6">
        <MonthlyComplaintsChart />
      </div>

      <div className="mt-6">
        <MonthlyComplaintsTable />
      </div>
    </section>
  );
}

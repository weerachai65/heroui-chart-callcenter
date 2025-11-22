"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import { ComplaintByBranchChart } from "./ComplaintByBranchChart";
import ComplaintByBranchTable from "./ComplaintByBranchTable";

export default function ComplaintByBranchView() {
  return (
    <section>
      <PageHeader
        title="Complaint ร้องเรียน"
        subtitle="สรุปข้อร้องเรียนแยกตามสาขา"
      />

      <div className="mt-6">
        <ComplaintByBranchChart />
      </div>

      <div className="mt-6">
        <ComplaintByBranchTable />
      </div>
    </section>
  );
}

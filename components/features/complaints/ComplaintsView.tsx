"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import StatusCard from "@/components/shared/cards/StatusCard";
import ComplaintsChart from "./ComplaintsChart";
import ComplaintsTable from "./ComplaintsTable";
import { useComplaintsData } from "@/lib/hooks/useComplaintsData";

export default function ComplaintsView() {
  const { stats } = useComplaintsData();

  return (
    <section>
      <PageHeader
        title="Recap case complaints from customers"
        subtitle="สถิติการจัดการเคสร้องเรียนจากลูกค้า"
      />

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatusCard
          title="Total Complaints"
          value={stats.totalComplaints}
          change={0}
          isPositive={true}
        />
        <StatusCard
          title="ปิดเคสแล้ว"
          value={stats.totalResolved}
          change={0}
          isPositive={true}
        />
        <StatusCard
          title="ยังไม่ปิดเคส"
          value={stats.totalUnresolved}
          change={0}
          isPositive={false}
        />
        <StatusCard
          title="Avg Resolve Rate"
          value={`${stats.avgResolvePercentage.toFixed(2)}%`}
          change={0}
          isPositive={true}
        />
      </div>

      <div className="mt-6">
        <ComplaintsChart />
      </div>

      <div className="mt-6">
        <ComplaintsTable />
      </div>
    </section>
  );
}

"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import StatusCard from "@/components/shared/cards/StatusCard";
import LineChart from "./LineChart";
import LineTable from "./LineTable";
import { useLineData } from "@/lib/hooks/useLineData";

export default function LineView() {
  const { stats } = useLineData();

  return (
    <section>
      <PageHeader
        title="LINE Official Account"
        subtitle="ข้อมูลการส่งข้อความและ Active Threads จาก LINE"
      />

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatusCard
          title="Total In Messages"
          value={stats.totalInMessages}
          change={12.5}
          isPositive={true}
        />
        <StatusCard
          title="Total Out Messages"
          value={stats.totalOutMessages}
          change={-8.2}
          isPositive={false}
        />
        <StatusCard
          title="Total Active Threads"
          value={stats.totalActiveThreads}
          change={-5.3}
          isPositive={false}
        />
        <StatusCard
          title="Avg Monthly In Messages"
          value={stats.avgMonthlyInMessages}
          change={stats.avgPortionInMsg > 50 ? 7.1 : -7.1}
          isPositive={stats.avgPortionInMsg > 50}
        />
      </div>

      <div className="mt-6">
        <LineChart />
      </div>

      <div className="mt-6">
        <LineTable />
      </div>
    </section>
  );
}

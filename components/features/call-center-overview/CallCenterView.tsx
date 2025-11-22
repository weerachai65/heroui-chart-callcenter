"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import StatusCard from "@/components/shared/cards/StatusCard";
import CallCenterChart from "./CallCenterChart";
import CallCenterTable from "./CallCenterTable";
import { useCallCenterData } from "@/lib/hooks/useCallCenterData";

export default function CallCenterView() {
  const { stats } = useCallCenterData();

  return (
    <section>
      <PageHeader
        title="Call Center Overview"
        subtitle="ภาพรวมข้อมูลการโทรและประสิทธิภาพการทำงาน"
      />

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatusCard
          title="Total Calls"
          value={stats.totalCalls}
          change={8.5}
          isPositive={true}
        />
        <StatusCard
          title="Answered Calls"
          value={stats.totalAnswered}
          change={12.3}
          isPositive={true}
        />
        <StatusCard
          title="Missed Calls"
          value={stats.totalMissed}
          change={-5.2}
          isPositive={false}
        />
        <StatusCard
          title="Answer Rate"
          value={`${stats.avgAnswerRate.toFixed(1)}%`}
          change={3.4}
          isPositive={true}
        />
      </div>

      <div className="mt-6">
        <CallCenterChart />
      </div>

      <div className="mt-6">
        <CallCenterTable />
      </div>
    </section>
  );
}

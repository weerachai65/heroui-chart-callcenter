"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import StatusCard from "@/components/shared/cards/StatusCard";
import CallStatusChart from "./CallStatusChart";
import CallStatusBarChart from "./CallStatusBarChart";
import CallStatusBreakdown from "./CallStatusBreakdown";
import CallStatusTable from "./CallStatusTable";
import { useCallStatusData } from "@/lib/hooks/useCallStatusData";

export default function CallStatusView() {
  const { stats } = useCallStatusData();

  return (
    <section>
      <PageHeader
        title="Call Center - Call Status"
        subtitle="สถิติการรับสายและสาเหตุของสายที่ไม่รับ"
      />

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatusCard
          title="รับสาย (Answer)"
          value={stats.answered}
          change={0}
          isPositive={true}
        />
        <StatusCard
          title="ไม่รับสาย (NoAnswer)"
          value={stats.noAnswer}
          change={0}
          isPositive={false}
        />
        <StatusCard
          title="รวมทั้งหมด"
          value={stats.totalCalls}
          change={0}
          isPositive={true}
        />
        <StatusCard
          title="Answer vs NoAnswer"
          value={`${stats.answerPercentage.toFixed(2)}% / ${stats.noAnswerPercentage.toFixed(2)}%`}
          change={0}
          isPositive={true}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <CallStatusChart />
        <CallStatusBarChart />
        <CallStatusBreakdown />
      </div>

      <div className="mt-6">
        <CallStatusTable />
      </div>
    </section>
  );
}

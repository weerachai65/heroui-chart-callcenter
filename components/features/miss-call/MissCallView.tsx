"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import StatusCard from "@/components/shared/cards/StatusCard";
import MissCallHeatmap from "./MissCallHeatmap";
import MissCallTable from "./MissCallTable";
import { useMissCallData } from "@/lib/hooks/useMissCallData";

export default function MissCallView() {
  const { stats } = useMissCallData();

  return (
    <section>
      <PageHeader
        title="Miss Call Management"
        subtitle="รายการและสถิติสายที่ไม่รับสาย"
      />

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatusCard
          title="สายไม่รับทั้งหมด"
          value={stats.total}
          change={0}
          isPositive={false}
        />
        <StatusCard
          title="NoAnswer"
          value={stats.noAnswer}
          change={0}
          isPositive={false}
        />
        <StatusCard
          title="ติดต่อกลับแล้ว"
          value={stats.contactedBack}
          change={0}
          isPositive={true}
        />
        <StatusCard
          title="Operator"
          value={stats.operator}
          change={0}
          isPositive={true}
        />
      </div>

      <div className="mt-6">
        <MissCallHeatmap />
      </div>

      <div className="mt-6">
        <MissCallTable />
      </div>
    </section>
  );
}

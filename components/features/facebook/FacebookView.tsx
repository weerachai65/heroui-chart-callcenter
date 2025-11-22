"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import StatusCard from "@/components/shared/cards/StatusCard";
import FacebookChart from "./FacebookChart";
import FacebookTable from "./FacebookTable";
import { useFacebookData } from "@/lib/hooks/useFacebookData";

export default function FacebookView() {
  const { stats } = useFacebookData();

  return (
    <section>
      <PageHeader
        title="Facebook Marketing"
        subtitle="ข้อมูลลูกค้าและการตอบกลับจาก Facebook"
      />

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatusCard
          title="Total New Customers"
          value={stats.totalNewCustomers}
          change={12.5}
          isPositive={true}
        />
        <StatusCard
          title="Avg Response Rate"
          value={`${stats.avgResponseRate.toFixed(1)}%`}
          change={2.3}
          isPositive={true}
        />
        <StatusCard
          title="Avg Response Time"
          value={`${stats.avgResponseTime} นาที`}
          change={-5.3}
          isPositive={false}
        />
        <StatusCard
          title="Avg Monthly New Customers"
          value={stats.avgMonthlyNewCustomers}
          change={7.1}
          isPositive={true}
        />
      </div>

      <div className="mt-6">
        <FacebookChart />
      </div>

      <div className="mt-6">
        <FacebookTable />
      </div>
    </section>
  );
}

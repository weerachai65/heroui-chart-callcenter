import * as React from "react";
import dynamic from "next/dynamic";
import {Card} from "@heroui/card";
import {Skeleton} from "@heroui/skeleton";

import StatusCards from "@/components/dashboard/overview/status-cards";
import SalesPerformance from "@/components/dashboard/overview/sales-performance";
import TrafficSource from "@/components/dashboard/overview/traffic-source";
const EmployeeTable = dynamic(() => import("@/components/dashboard/overview/employee-table"), {
  ssr: false,
  loading: () => (
    <Card className="mt-3 w-full space-y-5" radius="lg">
      <Skeleton className="rounded-lg">
        <div className="relative min-h-[320px] rounded-lg bg-default-300" />
      </Skeleton>
    </Card>
  ),
});

export default function OverviewContent() {
  return (
    <div className="mt-8">
      <StatusCards />
      <div className="sm:mt-4 sm:flex sm:gap-3">
        <SalesPerformance />
        <TrafficSource />
      </div>
      <EmployeeTable title="All Employees" />
    </div>
  );
}

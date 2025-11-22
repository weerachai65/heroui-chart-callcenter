"use client";
import * as React from "react";
import dynamic from "next/dynamic";
import {Card} from "@heroui/card";
import {Skeleton} from "@heroui/skeleton";

import TeamHeader from "@/components/team/team-header";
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

export default function TeamView() {
  return (
    <section>
      <TeamHeader />
      <EmployeeTable />
    </section>
  );
}

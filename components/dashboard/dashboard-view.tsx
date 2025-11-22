import * as React from "react";

import DashboardHeader from "@/components/dashboard/dashboard-header";
import DashboardTabs from "@/components/dashboard/dashboard-tabs";

export default function DashboardView() {
  return (
    <section>
      {/*  dashboard header*/}
      <DashboardHeader />
      {/*  dashboard tabs*/}
      <DashboardTabs />
    </section>
  );
}

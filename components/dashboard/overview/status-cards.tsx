import * as React from "react";

import StatsCard from "@/components/dashboard/overview/status-card";

export default function StatusCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatsCard change={3.3} isPositive={true} title="Total Revenue" value="$228,441" />
      <StatsCard change={3.3} isPositive={false} title="Total Expense" value="$25,108" />
      <StatsCard change={3.3} isPositive={true} title="Total Sales" value="458" />
      <StatsCard change={4.1} isPositive={true} title="Total Profit" value="$203,133" />
    </div>
  );
}

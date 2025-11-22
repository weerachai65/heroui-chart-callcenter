import MissCallWeeklyChart from "@/components/features/miss-call/MissCallWeeklyChart";
import MissCallWeeklyTable from "@/components/features/miss-call/MissCallWeeklyTable";

export default function Page() {
  return (
    <div className="space-y-6">
      <MissCallWeeklyChart />
      <MissCallWeeklyTable />
    </div>
  );
}
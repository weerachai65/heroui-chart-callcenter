import MissCallHourlyChart from "@/components/features/miss-call/MissCallHourlyChart";
import MissCallHourlyTable from "@/components/features/miss-call/MissCallHourlyTable";

export default function Page() {
  return (
    <div className="space-y-6">
      <MissCallHourlyChart />
      <MissCallHourlyTable />
    </div>
  );
}
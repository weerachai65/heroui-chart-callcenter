"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import { ComplimentCategoriesChart } from "./ComplimentCategoriesChart";
import ComplimentCategoriesTable from "./ComplimentCategoriesTable";

export default function ComplimentCategoriesView() {
  return (
    <section>
      <PageHeader
        title="Compliment Categories"
        subtitle="สรุปหมวดหมู่คำชมรายเดือน"
      />

      <div className="mt-6">
        <ComplimentCategoriesChart />
      </div>

      <div className="mt-6">
        <ComplimentCategoriesTable />
      </div>
    </section>
  );
}

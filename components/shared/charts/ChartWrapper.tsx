"use client";

import dynamic from "next/dynamic";
import { Spinner } from "@heroui/spinner";

const Chart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center">
      <Spinner size="lg" />
    </div>
  ),
});

export default Chart;

"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import { DataGridPremium, GridColDef, GridRowModel } from "@mui/x-data-grid-premium";
import { useLineData } from "@/lib/hooks/useLineData";

const columns: GridColDef[] = [
  { field: "month", headerName: "Month", flex: 1 },
  {
    field: "inMessages",
    headerName: "In Messages",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "outMessages",
    headerName: "Out Messages",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "activeThreads",
    headerName: "Active Threads",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "portionInMsg",
    headerName: "% Portion InMsg",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return `${Number(value).toFixed(2)}%`;
    },
  },
  {
    field: "portionOutMsg",
    headerName: "% Portion OutMsg",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return `${Number(value).toFixed(2)}%`;
    },
  },
];

export default function LineTable() {
  const { data, loading } = useLineData();

  const rows: GridRowModel[] = useMemo(() => {
    return data.map((item, index) => ({
      id: index + 1,
      month: item.month,
      inMessages: item.inMessages,
      outMessages: item.outMessages,
      activeThreads: item.activeThreads,
      portionInMsg: item.portionInMsg,
      portionOutMsg: item.portionOutMsg,
    }));
  }, [data]);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">Monthly LINE Official Account Report</h3>
        <div style={{ height: 560, width: "100%" }}>
          {loading ? (
            <div className="flex h-full items-center justify-center">
              <p className="text-gray-500">กำลังโหลดข้อมูล...</p>
            </div>
          ) : rows.length > 0 ? (
            <DataGridPremium
              rows={rows}
              columns={columns}
              columnGroupHeaderHeight={36}
              showToolbar
              slotProps={{
                toolbar: {
                  showQuickFilter: false,
                },
              }}
              disableRowSelectionOnClick={true}
              density="comfortable"
              sx={{ "& .MuiDataGrid-cell": { outline: "none" } }}
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <p className="text-gray-500">ไม่มีข้อมูล</p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import { DataGridPremium, GridColDef, GridRowModel } from "@mui/x-data-grid-premium";
import { useCallStatusData } from "@/lib/hooks/useCallStatusData";

const columns: GridColDef[] = [
  { field: "status", headerName: "สถานะการโทร", flex: 1 },
  {
    field: "count",
    headerName: "จำนวน (สาย)",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "percentage",
    headerName: "สัดส่วน (%)",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toFixed(2) + "%";
    },
  },
];

export default function CallStatusTable() {
  const { data, loading } = useCallStatusData();

  const rows: GridRowModel[] = useMemo(() => {
    return data.map((item, index) => ({
      id: index + 1,
      status: item.status,
      count: item.count,
      percentage: item.percentage,
    }));
  }, [data]);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">Call Status Overview</h3>
        <div style={{ height: 360, width: "100%" }}>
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

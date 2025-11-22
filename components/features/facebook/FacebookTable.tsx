"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import { DataGridPremium, GridColDef, GridRowModel } from "@mui/x-data-grid-premium";
import { useFacebookData } from "@/lib/hooks/useFacebookData";

const columns: GridColDef[] = [
  { field: "month", headerName: "Month", flex: 1 },
  {
    field: "newCustomers",
    headerName: "Facebook (ลูกค้าใหม่)",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "responseRate",
    headerName: "% อัตราการตอบกลับ",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return `${Number(value).toFixed(0)}%`;
    },
  },
  {
    field: "responseTime",
    headerName: "นาทีในการตอบกลับ",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return `${Number(value).toLocaleString()} นาที`;
    },
  },
];

export default function FacebookTable() {
  const { data, loading } = useFacebookData();

  const rows: GridRowModel[] = useMemo(() => {
    return data.map((item, index) => ({
      id: index + 1,
      month: item.month,
      newCustomers: item.newCustomers,
      responseRate: item.responseRate,
      responseTime: item.responseTime,
    }));
  }, [data]);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">Monthly Facebook Report</h3>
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

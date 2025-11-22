"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import { DataGridPremium, GridColDef, GridRowModel } from "@mui/x-data-grid-premium";
import { useComplaintsData } from "@/lib/hooks/useComplaintsData";

const columns: GridColDef[] = [
  {
    field: "month",
    headerName: "เดือน",
    flex: 1,
    minWidth: 120,
  },
  {
    field: "resolved",
    headerName: "ปิดเคส",
    flex: 1,
    minWidth: 120,
    type: "number",
    valueFormatter: (value: number) => value?.toLocaleString(),
  },
  {
    field: "unresolved",
    headerName: "ไม่ปิดเคส",
    flex: 1,
    minWidth: 120,
    type: "number",
    valueFormatter: (value: number) => value?.toLocaleString(),
  },
  {
    field: "total",
    headerName: "รวม",
    flex: 1,
    minWidth: 120,
    type: "number",
    valueGetter: (value, row) => row.resolved + row.unresolved,
    valueFormatter: (value: number) => value?.toLocaleString(),
  },
  {
    field: "resolvePercentage",
    headerName: "% การปิดเคส",
    flex: 1,
    minWidth: 140,
    type: "number",
    valueFormatter: (value: number) => `${value?.toFixed(2)}%`,
  },
];

export default function ComplaintsTable() {
  const { data, loading } = useComplaintsData();

  const rows: GridRowModel[] = useMemo(() => {
    return data.map((item, index) => ({
      id: index + 1,
      month: item.month,
      resolved: item.resolved,
      unresolved: item.unresolved,
      total: item.resolved + item.unresolved,
      resolvePercentage: item.resolvePercentage,
    }));
  }, [data]);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">รายละเอียดการจัดการเคสร้องเรียน</h3>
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

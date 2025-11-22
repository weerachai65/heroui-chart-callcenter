"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import { DataGridPremium, GridColDef, GridRowModel } from "@mui/x-data-grid-premium";
import { useComplimentData } from "@/lib/hooks/useComplimentData";

const columns: GridColDef[] = [
  {
    field: "month",
    headerName: "เดือน",
    flex: 1,
    minWidth: 120,
  },
  {
    field: "value",
    headerName: "จำนวนคำชม",
    flex: 1,
    minWidth: 150,
    type: "number",
    valueFormatter: (value: number) => value?.toLocaleString(),
  },
];

export default function ComplimentTable() {
  const { data, isLoading } = useComplimentData();

  const rows: GridRowModel[] = useMemo(() => {
    return data.map((item, index) => ({
      id: index + 1,
      month: item.month,
      value: item.value,
    }));
  }, [data]);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">รายละเอียดคำชมรายเดือน</h3>
        <div style={{ height: 560, width: "100%" }}>
          {isLoading ? (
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

"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import { DataGridPremium, GridColDef, GridRowModel } from "@mui/x-data-grid-premium";
import { getMissCallWeeklyData } from "@/lib/api/miss-call";

const columns: GridColDef[] = [
  {
    field: "day",
    headerName: "วัน",
    flex: 1,
    minWidth: 150,
  },
  {
    field: "count",
    headerName: "จำนวนสาย",
    flex: 1,
    minWidth: 150,
    type: "number",
    valueFormatter: (value: number) => value?.toLocaleString(),
  },
];

export default function MissCallWeeklyTable() {
  const data = getMissCallWeeklyData();

  const rows: GridRowModel[] = useMemo(() => {
    return data.map((item, index) => ({
      id: index + 1,
      day: item.day,
      count: item.count,
    }));
  }, [data]);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">รายละเอียดการรับสายแต่ละวันของสัปดาห์</h3>
        <div style={{ height: 400, width: "100%" }}>
          {rows.length > 0 ? (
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

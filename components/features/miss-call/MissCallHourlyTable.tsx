"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import { DataGridPremium, GridColDef, GridRowModel } from "@mui/x-data-grid-premium";
import { getMissCallHourlyData } from "@/lib/api/miss-call";

const columns: GridColDef[] = [
  {
    field: "hour",
    headerName: "ช่วงเวลา",
    flex: 1,
    minWidth: 120,
  },
  {
    field: "count",
    headerName: "จำนวนสาย",
    flex: 1,
    minWidth: 120,
    type: "number",
    valueFormatter: (value: number) => value?.toLocaleString(),
  },
];

export default function MissCallHourlyTable() {
  const data = getMissCallHourlyData();

  const rows: GridRowModel[] = useMemo(() => {
    return data.map((item, index) => ({
      id: index + 1,
      hour: item.hour,
      count: item.count,
    }));
  }, [data]);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">รายละเอียดการรับสายตามช่วงเวลา</h3>
        <div style={{ height: 560, width: "100%" }}>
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

"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import { DataGridPremium, GridColDef, GridRowModel } from "@mui/x-data-grid-premium";
import { useComplaintTrendsData } from "@/lib/hooks/useComplaintTrendsData";

const columns: GridColDef[] = [
  {
    field: "month",
    headerName: "เดือน",
    flex: 1,
    minWidth: 120,
  },
  {
    field: "complaints",
    headerName: "จำนวนข้อร้องเรียน",
    flex: 1,
    minWidth: 150,
    type: "number",
    valueFormatter: (value: number) => value?.toLocaleString(),
  },
  {
    field: "cumulativeWeek",
    headerName: "จำนวนสัปดาห์ที่เปิด",
    flex: 1,
    minWidth: 150,
    type: "number",
    valueFormatter: (value: number) => value?.toLocaleString(),
  },
];

export default function ComplaintTrendsTable() {
  const { data, isLoading } = useComplaintTrendsData();

  const rows: GridRowModel[] = useMemo(() => {
    return data.map((item, index) => ({
      id: index + 1,
      month: item.month,
      complaints: item.complaints,
      cumulativeWeek: item.cumulativeWeek,
    }));
  }, [data]);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">รายละเอียดข้อร้องเรียนรายเดือน</h3>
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

"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import { DataGridPremium, GridColDef, GridRowModel } from "@mui/x-data-grid-premium";
import { useComplaintByBranchData } from "@/lib/hooks/useComplaintByBranchData";

const columns: GridColDef[] = [
  {
    field: "branch",
    headerName: "สาขา",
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
    field: "level",
    headerName: "ระดับ",
    flex: 1,
    minWidth: 100,
    type: "number",
    valueFormatter: (value: number) => value?.toLocaleString(),
  },
];

export default function ComplaintByBranchTable() {
  const { data, isLoading } = useComplaintByBranchData();

  const rows: GridRowModel[] = useMemo(() => {
    return data.map((item, index) => ({
      id: index + 1,
      branch: item.branch,
      complaints: item.complaints,
      level: item.level,
    }));
  }, [data]);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">รายละเอียดข้อร้องเรียนแยกตามสาขา</h3>
        <div style={{ height: 600, width: "100%" }}>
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

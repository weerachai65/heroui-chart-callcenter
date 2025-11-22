"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { DataGridPremium, GridColDef, GridRowModel } from "@mui/x-data-grid-premium";
import { useMissCallData } from "@/lib/hooks/useMissCallData";

const columns: GridColDef[] = [
  { 
    field: "phoneNumber", 
    headerName: "เบอร์ที่ไม่รับสาย", 
    flex: 1,
    minWidth: 150,
  },
  {
    field: "status",
    headerName: "สถานะ",
    flex: 1,
    minWidth: 150,
    renderCell: (params) => {
      const status = params.value as string;
      let color: "danger" | "success" | "primary" = "danger";
      
      if (status === "ติดต่อกลับแล้ว") {
        color = "success";
      } else if (status.startsWith("operator")) {
        color = "primary";
      }
      
      return (
        <Chip color={color} variant="flat" size="sm">
          {status}
        </Chip>
      );
    },
  },
  {
    field: "missedDate",
    headerName: "วันที่ไม่รับสาย",
    flex: 1,
    minWidth: 130,
  },
  {
    field: "missedTime",
    headerName: "ช่วงเวลาที่ไม่รับสาย",
    flex: 1,
    minWidth: 150,
  },
];

export default function MissCallTable() {
  const { data, loading } = useMissCallData();

  const rows: GridRowModel[] = useMemo(() => {
    return data.map((item) => ({
      id: item.id,
      phoneNumber: item.phoneNumber,
      status: item.status,
      missedDate: item.missedDate,
      missedTime: item.missedTime,
    }));
  }, [data]);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">รายการเบอร์ที่ไม่รับสาย</h3>
        <div style={{ height: 600, width: "100%" }}>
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
                  showQuickFilter: true,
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

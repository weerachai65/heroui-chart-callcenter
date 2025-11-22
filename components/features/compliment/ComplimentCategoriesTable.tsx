"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import { DataGridPremium, GridColDef, GridRowModel } from "@mui/x-data-grid-premium";
import { useComplimentCategoriesData } from "@/lib/hooks/useComplimentCategoriesData";

export default function ComplimentCategoriesTable() {
  const { data, isLoading } = useComplimentCategoriesData();

  // Flatten data for table display
  const rows: GridRowModel[] = useMemo(() => {
    const flattenedRows: GridRowModel[] = [];
    let rowId = 1;

    data.forEach((monthData) => {
      monthData.feedback_categories.forEach((category) => {
        flattenedRows.push({
          id: rowId++,
          month: monthData.month,
          categoryName: category.name,
          count: category.count,
        });
      });
    });

    return flattenedRows;
  }, [data]);

  const columns: GridColDef[] = [
    {
      field: "month",
      headerName: "เดือน",
      flex: 1,
      minWidth: 120,
    },
    {
      field: "categoryName",
      headerName: "หมวดหมู่",
      flex: 1,
      minWidth: 150,
    },
    {
      field: "count",
      headerName: "จำนวน",
      flex: 1,
      minWidth: 120,
      type: "number",
      valueFormatter: (value: number) => value?.toLocaleString(),
    },
  ];

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">รายละเอียดหมวดหมู่คำชมรายเดือน</h3>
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

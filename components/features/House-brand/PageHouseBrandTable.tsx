'use client';

import React, { useMemo } from 'react';
import { Card } from "@heroui/card";
import { DataGridPremium, GridColDef, GridRowModel } from "@mui/x-data-grid-premium";
import { usePageHouseBrandData } from '@/lib/hooks/usePageHouseBrandData';

const columns: GridColDef[] = [
  { field: "brand", headerName: "Brand", flex: 1 },
  {
    field: "percentage",
    headerName: "Market Share (%)",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return `${Number(value).toFixed(1)}%`;
    },
  },
];

export default function PageHouseBrandTable() {
  const { data, isLoading } = usePageHouseBrandData();

  const rows: GridRowModel[] = useMemo(() => {
    return data.map((item, index) => ({
      id: index + 1,
      ...item
    }));
  }, [data]);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">Market Share Data</h3>
        <div style={{ height: 400, width: "100%" }}>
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

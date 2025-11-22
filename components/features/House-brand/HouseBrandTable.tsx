'use client';

import React, { useMemo } from 'react';
import { Card } from "@heroui/card";
import { DataGridPremium, GridColDef, GridRowModel } from "@mui/x-data-grid-premium";
import { useHouseBrandData } from '@/lib/hooks/useHouseBrandData';

const columns: GridColDef[] = [
  { field: "month", headerName: "Month", flex: 1 },
  {
    field: "The Magnet",
    headerName: "The Magnet",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "Verno",
    headerName: "Verno",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "ELON",
    headerName: "ELON",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "ไซส์ลาเซลล์ ELON",
    headerName: "ไซส์ลาเซลล์ ELON",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "SENIX THAILAND",
    headerName: "SENIX THAILAND",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
];

export default function HouseBrandTable() {
  const { data, isLoading } = useHouseBrandData();

  const rows: GridRowModel[] = useMemo(() => {
    return data.map((item, index) => ({
      id: index + 1,
      ...item
    }));
  }, [data]);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">Monthly House Brand Report</h3>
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

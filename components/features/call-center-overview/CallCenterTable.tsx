"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import { DataGridPremium, GridColDef, GridRowModel } from "@mui/x-data-grid-premium";
import { useCallCenterData } from "@/lib/hooks/useCallCenterData";

const columns: GridColDef[] = [
  { field: "month", headerName: "เดือน", flex: 1 },
  {
    field: "totalCalls",
    headerName: "รวมทั้งหมด",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "answeredCalls",
    headerName: "รับสาย",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "missedCalls",
    headerName: "ไม่รับสาย",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "busyCalls",
    headerName: "สายไม่ว่าง",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "callerDropCalls",
    headerName: "ต้นทางยกเลิกสาย",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "failCalls",
    headerName: "ติดต่อไม่สำเร็จ",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString();
    },
  },
  {
    field: "busyRate",
    headerName: "% สายไม่ว่าง",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toFixed(2) + "%";
    },
  },
  {
    field: "answerRate",
    headerName: "% รับสาย",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toFixed(2) + "%";
    },
  },
  {
    field: "avgCallDuration",
    headerName: "เวลาสายเฉลี่ย",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      const minutes = Math.floor(Number(value) / 60);
      const seconds = Number(value) % 60;
      return `${minutes}:${seconds.toString().padStart(2, '0')} นาที`;
    },
  },
  {
    field: "avgWaitTime",
    headerName: "เวลารอเฉลี่ย",
    type: "number",
    flex: 1,
    valueFormatter: (value: number | null) => {
      if (value == null) return "";
      return Number(value).toLocaleString() + " วินาที";
    },
  },
];

export default function CallCenterTable() {
  const { data, loading } = useCallCenterData();

  const rows: GridRowModel[] = useMemo(() => {
    return data.map((item, index) => {
      const total = item.totalCalls + item.busyCalls + item.callerDropCalls + item.failCalls;
      return {
        id: index + 1,
        month: item.month,
        totalCalls: item.totalCalls,
        answeredCalls: item.answeredCalls,
        missedCalls: item.missedCalls,
        busyCalls: item.busyCalls,
        callerDropCalls: item.callerDropCalls,
        failCalls: item.failCalls,
        busyRate: total > 0 ? (item.busyCalls / total) * 100 : 0,
        answerRate: item.totalCalls > 0 ? (item.answeredCalls / item.totalCalls) * 100 : 0,
        avgCallDuration: item.avgCallDuration,
        avgWaitTime: item.avgWaitTime,
      };
    });
  }, [data]);

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-xl font-semibold">Monthly Call Center Report</h3>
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

"use client";

import { useMemo } from "react";
import { Card } from "@heroui/card";
import { useMissCallData } from "@/lib/hooks/useMissCallData";
import { getMissCallHeatmapData } from "@/lib/api/miss-call";
import { MissCallHeatmapRow } from "@/types/api/miss-call";

// ฟังก์ชันกำหนดสีตามค่า (ส้ม = มากสุดในเดือน, ฟ้า = น้อยสุดในเดือน, ขาว = อื่นๆ)
function getHeatmapColor(
  value: number, 
  isTotal: boolean, 
  colIndex: number, 
  row: MissCallHeatmapRow,
  columns: string[]
): string {
  // คอลัมน์สุดท้าย (รวมเดือนทั้งหมด) = เหลือง
  if (colIndex === 7) {
    return "bg-yellow-300 text-gray-900 font-semibold";
  }
  
  // แถวสุดท้าย (รวมเดือนทั้งหมด) = เหลือง
  if (isTotal) {
    return "bg-yellow-300 text-gray-900 font-semibold";
  }

  // หาค่าในแถวนี้ (เฉพาะวัน จันทร์-อาทิตย์ ไม่นับคอลัมน์รวม)
  const rowValues = columns.slice(0, 7).map(col => row[col] as number);
  const maxInRow = Math.max(...rowValues);
  const minInRow = Math.min(...rowValues);
  
  // ค่ามากที่สุดในเดือน → ส้ม
  if (value === maxInRow) {
    return "bg-orange-500 text-white font-semibold";
  }
  
  // ค่าน้อยที่สุดในเดือน → ฟ้า
  if (value === minInRow) {
    return "bg-blue-400 text-white font-semibold";
  }
  
  // ค่าอื่นๆ → ขาว
  return "bg-white text-gray-900";
}

export default function MissCallHeatmap() {
  const { loading } = useMissCallData();

  const { data, columns } = useMemo(() => getMissCallHeatmapData(), []);

  if (loading) {
    return (
      <Card className="w-full" radius="lg">
        <div className="p-6">
          <div className="flex h-[400px] items-center justify-center">
            <p className="text-gray-500">กำลังโหลดข้อมูล...</p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="w-full" radius="lg">
      <div className="p-6">
        <h3 className="mb-4 text-2xl font-bold text-orange-600">Call center</h3>
        <p className="mb-4 text-sm text-gray-600">
          จำนวนลูกค้าทั้งหมดติดต่อเข้ามาในแต่ละวันของสัปดาห์ ระหว่างเดือน กรกฎาคม 2567 - กรกฎาคม 2568
        </p>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-400">
            <thead>
              <tr className="bg-background-100">
                <th className="sticky left-0 z-10 bg-background-100 border border-gray-400 px-3 py-2 text-sm font-semibold text-center">
                  เดือน
                </th>
                {columns.map((col, index) => (
                  <th
                    key={index}
                    className="border border-gray-400 px-3 py-2 text-sm font-semibold text-center whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, rowIndex) => {
                const isTotal = rowIndex === data.length - 1;
                return (
                  <tr key={rowIndex}>
                    <td className={`sticky left-0 z-10 border border-gray-400 px-3 py-2 text-sm font-semibold text-center whitespace-nowrap ${isTotal ? 'bg-background-200' : 'bg-background-50'}`}>
                      {row.month}
                    </td>
                    {columns.map((col, colIndex) => {
                      const value = row[col] as number;
                      return (
                        <td
                          key={colIndex}
                          className={`border border-gray-400 px-3 py-2 text-center text-sm ${getHeatmapColor(value, isTotal, colIndex, row, columns)}`}
                        >
                          {value.toLocaleString()}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-6 h-4 bg-orange-500 border border-gray-300"></div>
            <span className="font-semibold">สีส้ม = วันที่มีคนติดต่อเข้ามามากที่สุดในเดือนนั้น</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-4 bg-blue-400 border border-gray-300"></div>
            <span className="font-semibold">สีน้ำเงิน = วันที่มีคนติดต่อเข้ามาน้อยที่สุดในเดือนนั้น</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-4 bg-yellow-300 border border-gray-300"></div>
            <span className="font-semibold">สีเหลือง = รวมเดือนทั้งหมด</span>
          </div>
        </div>
      </div>
    </Card>
  );
}

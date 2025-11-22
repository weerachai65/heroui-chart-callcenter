import { ComplaintsData } from "@/types/api/complaints";

export async function getComplaintsData(): Promise<ComplaintsData[]> {
  // Mock data - แทนที่ด้วย API call จริง
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { month: "Jul-24", resolved: 112, unresolved: 0, resolvePercentage: 100 },
        { month: "Aug-24", resolved: 124, unresolved: 0, resolvePercentage: 100 },
        { month: "Sep-24", resolved: 116, unresolved: 0, resolvePercentage: 100 },
        { month: "Oct-24", resolved: 112, unresolved: 0, resolvePercentage: 100 },
        { month: "Nov-24", resolved: 122, unresolved: 0, resolvePercentage: 100 },
        { month: "Dec-24", resolved: 125, unresolved: 0, resolvePercentage: 100 },
        { month: "Jan-25", resolved: 112, unresolved: 0, resolvePercentage: 100 },
        { month: "Feb-25", resolved: 104, unresolved: 0, resolvePercentage: 100 },
        { month: "Mar-25", resolved: 143, unresolved: 0, resolvePercentage: 100 },
        { month: "Apr-25", resolved: 145, unresolved: 0, resolvePercentage: 100 },
        { month: "May-25", resolved: 166, unresolved: 0, resolvePercentage: 100 },
        { month: "Jun-25", resolved: 175, unresolved: 0, resolvePercentage: 100 },
        { month: "Jul-25", resolved: 198, unresolved: 0, resolvePercentage: 100 },
      ]);
    }, 500);
  });
}

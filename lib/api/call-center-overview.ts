import { CallCenterMonthlyData } from "@/types/api/call-center-overview";

// Static data for Call Center Overview (will be replaced with API call later)
export const callCenterMonthlyData: CallCenterMonthlyData[] = [
  { month: "Jul-24", totalCalls: 2381, answeredCalls: 2274, missedCalls: 107, busyCalls: 12386, callerDropCalls: 196, failCalls: 7, avgCallDuration: 245, avgWaitTime: 32 },
  { month: "Aug-24", totalCalls: 2421, answeredCalls: 2250, missedCalls: 171, busyCalls: 12281, callerDropCalls: 177, failCalls: 5, avgCallDuration: 238, avgWaitTime: 28 },
  { month: "Sep-24", totalCalls: 2391, answeredCalls: 2283, missedCalls: 108, busyCalls: 12845, callerDropCalls: 169, failCalls: 4, avgCallDuration: 252, avgWaitTime: 35 },
  { month: "Oct-24", totalCalls: 2513, answeredCalls: 2372, missedCalls: 141, busyCalls: 13521, callerDropCalls: 202, failCalls: 10, avgCallDuration: 241, avgWaitTime: 30 },
  { month: "Nov-24", totalCalls: 2460, answeredCalls: 2355, missedCalls: 105, busyCalls: 13617, callerDropCalls: 178, failCalls: 7, avgCallDuration: 248, avgWaitTime: 33 },
  { month: "Dec-24", totalCalls: 2378, answeredCalls: 2286, missedCalls: 92, busyCalls: 12743, callerDropCalls: 167, failCalls: 5, avgCallDuration: 243, avgWaitTime: 29 },
  { month: "Jan-25", totalCalls: 2095, answeredCalls: 2043, missedCalls: 52, busyCalls: 12849, callerDropCalls: 134, failCalls: 2, avgCallDuration: 251, avgWaitTime: 31 },
  { month: "Feb-25", totalCalls: 2153, answeredCalls: 2086, missedCalls: 67, busyCalls: 12501, callerDropCalls: 162, failCalls: 0, avgCallDuration: 246, avgWaitTime: 34 },
  { month: "Mar-25", totalCalls: 2150, answeredCalls: 2074, missedCalls: 76, busyCalls: 12970, callerDropCalls: 182, failCalls: 6, avgCallDuration: 249, avgWaitTime: 30 },
  { month: "Apr-25", totalCalls: 2133, answeredCalls: 2044, missedCalls: 89, busyCalls: 12272, callerDropCalls: 166, failCalls: 13, avgCallDuration: 253, avgWaitTime: 32 },
  { month: "May-25", totalCalls: 2322, answeredCalls: 2229, missedCalls: 93, busyCalls: 13095, callerDropCalls: 132, failCalls: 6, avgCallDuration: 247, avgWaitTime: 31 },
  { month: "Jun-25", totalCalls: 1539, answeredCalls: 1494, missedCalls: 45, busyCalls: 12050, callerDropCalls: 147, failCalls: 8, avgCallDuration: 250, avgWaitTime: 33 },
  { month: "Jul-25", totalCalls: 1639, answeredCalls: 1569, missedCalls: 70, busyCalls: 9718, callerDropCalls: 147, failCalls: 7, avgCallDuration: 254, avgWaitTime: 29 },
];

export async function getCallCenterMonthlyData(): Promise<CallCenterMonthlyData[]> {
  return Promise.resolve(callCenterMonthlyData);
}

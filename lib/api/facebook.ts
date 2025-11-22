import { FacebookData } from "@/types/api/facebook";

// Static data for now (will be replaced with API call later)
const facebookStaticData: FacebookData[] = [
  { month: "Jul-24", newCustomers: 929, responseRate: 100, responseTime: 16 },
  { month: "Aug-24", newCustomers: 1012, responseRate: 100, responseTime: 20 },
  { month: "Sep-24", newCustomers: 693, responseRate: 98, responseTime: 26 },
  { month: "Oct-24", newCustomers: 975, responseRate: 100, responseTime: 29 },
  { month: "Nov-24", newCustomers: 789, responseRate: 97, responseTime: 37 },
  { month: "Dec-24", newCustomers: 1090, responseRate: 100, responseTime: 27 },
  { month: "Jan-25", newCustomers: 925, responseRate: 97, responseTime: 24 },
  { month: "Feb-25", newCustomers: 711, responseRate: 96, responseTime: 28 },
  { month: "Mar-25", newCustomers: 724, responseRate: 97, responseTime: 20 },
  { month: "Apr-25", newCustomers: 731, responseRate: 98, responseTime: 32 },
  { month: "May-25", newCustomers: 1095, responseRate: 98, responseTime: 22 },
  { month: "Jun-25", newCustomers: 776, responseRate: 100, responseTime: 17 },
  { month: "Jul-25", newCustomers: 548, responseRate: 100, responseTime: 35 },
];

export async function getFacebookData(): Promise<FacebookData[]> {
  // Simulate async operation
  return Promise.resolve(facebookStaticData);
  
  // ภายหลังเปลี่ยนเป็น:
  // const response = await fetch('/api/data/facebook');
  // return response.json();
}

export { facebookStaticData };

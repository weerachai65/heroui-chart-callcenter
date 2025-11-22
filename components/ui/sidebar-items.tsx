import {Chip} from "@heroui/chip";
import home2Icon from "@iconify/icons-solar/home-2-linear";
import billListOutline from "@iconify/icons-solar/bill-list-outline";
import phoneCallingLinear from "@iconify/icons-solar/phone-calling-linear";
import usersGroupTwoRoundedOutline from "@iconify/icons-solar/users-group-two-rounded-outline";
import sortByTimeLinear from "@iconify/icons-solar/sort-by-time-linear";
import chartOutline from "@iconify/icons-solar/chart-outline";
import settingsOutline from "@iconify/icons-solar/settings-outline";


import {SidebarItemType, type SidebarItem} from "./sidebar";


export const sidebarItems: SidebarItem[] = [
  {
    key: "dashboard",
    href: "/",
    icon: home2Icon,
    title: "Dashboard",
  },
  {
    key: "call-center",
    href: "/call-center",
    icon: phoneCallingLinear,
    title: "Call Center",
    type: SidebarItemType.Nest,
    items: [
      {
        key: "call-center-overview",
        href: "/call-center",
        title: "Overview",
        icon: phoneCallingLinear,
      },
      {
        key: "call-status",
        href: "/call-status",
        icon: phoneCallingLinear,
        title: "Call Status",
      },
      {
        key: "miss-call",
        href: "/miss-call",
        icon: phoneCallingLinear,
        title: "All Call",
      },
      {
        key: "callweek",
        href: "/callweek",
        icon: phoneCallingLinear,
        title: "Call Week",
      },
      {
        key: "callhourly",
        href: "/callhourly",
        icon: phoneCallingLinear,
        title: "Call Hourly",
      },
    ],
  },

  {
    key: "complaints",
    href: "/complaints",
    icon: chartOutline,
    title: "Complaints",
    type: SidebarItemType.Nest,
    items: [
      {
        key: "complaints-overview",
        href: "/complaints",
        title: "Overview",
        icon: chartOutline,
      },
      {
        key: "monthlycomplaints",
        href: "/monthlycomplaints",
        icon: chartOutline,
        title: "Monthly Complaints",
      },
      {
        key: "complaint-trends",
        href: "/complaint-trends",
        icon: chartOutline,
        title: "Complaint Trends",
      },
      {
        key: "complaint-by-branch",
        href: "/complaint-by-branch",
        icon: chartOutline,
        title: "Complaint by Branch",
      },
      {
        key: "compliment",
        href: "/compliment",
        icon: chartOutline,
        title: "Compliment",
      },
      {
        key: "compliment-categories",
        href: "/compliment-categories",
        icon: chartOutline,
        title: "Compliment Categories",
      },
    ],
  },

  {
    key: "house-brand",
    href: "/house-brand",
    icon: chartOutline,
    title: "House Brand",
    type: SidebarItemType.Nest,
    items: [
      {
        key: "house-brand-overview",
        href: "/house-brand",
        title: "Overview",
        icon: chartOutline,
      },
      {
        key: "page-house-brand",
        href: "/house-brand/page-house-brand",
        title: "Page House Brand",
        icon: chartOutline,
      },
    ],
  },
  {
    key: "line",
    href: "/line",
    icon: chartOutline,
    title: "Line",
  },

  {
    key: "facebook",
    href: "/facebook",
    icon: chartOutline,
    title: "Facebook",
  },

 
  
  


  {
    key: "team",
    href: "/team",
    icon: usersGroupTwoRoundedOutline,
    title: "Team",
  },
  
  {
    key: "settings",
    href: "/settings",
    icon: settingsOutline,
    title: "Settings",
  },
];

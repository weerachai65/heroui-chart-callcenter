import React from "react";
import {Icon} from "@iconify/react/dist/offline";
import {AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer} from "recharts";
import {Button} from "@heroui/button";
import MenuDotsIcon from "@iconify/icons-solar/menu-dots-bold";
import {Card, CardBody} from "@heroui/card";

export default function TrafficSource() {
  const trafficData = [
    {month: "Jan", organic: 30, paid: 20},
    {month: "Feb", organic: 40, paid: 25},
    {month: "Mar", organic: 45, paid: 40},
    {month: "Apr", organic: 55, paid: 35},
    {month: "May", organic: 50, paid: 45},
    {month: "Jun", organic: 60, paid: 30},
    {month: "Jul", organic: 65, paid: 40},
    {month: "Aug", organic: 70, paid: 50},
    {month: "Sep", organic: 60, paid: 55},
    {month: "Oct", organic: 65, paid: 45},
    {month: "Nov", organic: 75, paid: 55},
    {month: "Dec", organic: 60, paid: 45},
  ];

  return (
    <Card className="mt-3 w-full border-none sm:mt-0 sm:flex-1" shadow="sm">
      <CardBody className="p-4">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-default-900">Traffic Source</h3>
            <div className="flex items-center justify-between gap-6">
              <div className="hidden items-center gap-6 sm:flex">
                <div className="flex items-center gap-3">
                  <div className="h-4 w-4 rounded-full bg-primary" />
                  <span className="text-sm font-medium text-content4-foreground">Organic</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-4 w-4 rounded-full bg-secondary" />
                  <span className="text-sm font-medium text-content4-foreground">Paid Ads</span>
                </div>
              </div>
              <Button isIconOnly size="sm" variant="light">
                <Icon
                  className="text-default-foreground"
                  height={24}
                  icon={MenuDotsIcon}
                  width={24}
                />
              </Button>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-6 sm:hidden">
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 rounded-full bg-primary" />
              <span className="text-sm font-medium text-content4-foreground">Organic</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 rounded-full bg-secondary" />
              <span className="text-sm font-medium text-content4-foreground">Paid Ads</span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <h4 className="text-4xl font-bold">231,856</h4>
          <p className="text-sm font-medium text-default-500">Sessions</p>
        </div>

        <div className="mt-4 h-[220px]">
          <ResponsiveContainer
            className="[&_.recharts-surface]:outline-none"
            height="100%"
            width="100%"
          >
            <AreaChart
              accessibilityLayer
              data={trafficData}
              margin={{top: 5, right: 5, bottom: 5, left: 0}}
            >
              <defs>
                <linearGradient id="colorOrganic" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#0070F3" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#0070F3" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="colorPaid" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#7928CA" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#7928CA" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#f5f5f5" vertical={false} />
              <XAxis
                axisLine={false}
                dataKey="month"
                style={{fontSize: "var(--heroui-font-size-tiny)"}}
                tick={{fontSize: 10}}
                tickLine={false}
              />
              <YAxis
                axisLine={false}
                domain={[0, "dataMax + 10"]}
                style={{fontSize: "var(--heroui-font-size-tiny)"}}
                tick={{fontSize: 10}}
                tickFormatter={(value) => `${value}k`}
                tickLine={false}
                width={42}
              />
              <Area
                dataKey="organic"
                fill="url(#colorOrganic)"
                fillOpacity={0.3}
                stroke="#006FEE"
                type="linear"
              />
              <Area
                dataKey="paid"
                fill="url(#colorPaid)"
                fillOpacity={0.3}
                stroke="#7828C8"
                type="linear"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardBody>
    </Card>
  );
}

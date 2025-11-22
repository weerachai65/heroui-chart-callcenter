"use client";

import type {ButtonProps} from "@heroui/button";

import {CardBody, CardProps} from "@heroui/card";
import React from "react";
import {BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer} from "recharts";
import {Card} from "@heroui/card";
import {Select, SelectItem} from "@heroui/select";
import {cn} from "@heroui/theme";
import {Icon} from "@iconify/react/dist/offline";
import arrowRightUpIcon from "@iconify/icons-solar/arrow-right-up-linear";
import arrowRightDownIcon from "@iconify/icons-solar/arrow-right-down-linear";

type ChartData = {
  weekday: string;
  [key: string]: string | number;
};
type SaleData = {
  change: number;
  isPositive: boolean;
  title: string;
  value: string;
};

type BarChartProps = {
  title: string;
  value: string;
  unit?: string;
  color: ButtonProps["color"];
  categories: string[];
  chartData: ChartData[];
  sales: SaleData[];
};

const data: BarChartProps[] = [
  {
    title: "Sales Performance",
    value: "1,200",
    sales: [
      {
        change: 3.3,
        isPositive: true,
        title: "Weekly Sales",
        value: "$28,441",
      },
      {
        change: 3.3,
        isPositive: true,
        title: "Daily Sales",
        value: "$4,063",
      },
      {
        change: 3.3,
        isPositive: true,
        title: "Total Sales",
        value: "278",
      },
    ],
    unit: "kcal",
    categories: ["Low", "Medium", "High"],
    color: "primary",
    chartData: [
      {
        weekday: "Mon",
        Low: 120,
        Medium: 280,
        High: 180,
      },
      {
        weekday: "Tue",
        Low: 150,
        Medium: 320,
        High: 220,
      },
      {
        weekday: "Wed",
        Low: 180,
        Medium: 250,
        High: 150,
      },
      {
        weekday: "Thu",
        Low: 140,
        Medium: 290,
        High: 180,
      },
      {
        weekday: "Fri",
        Low: 160,
        Medium: 270,
        High: 190,
      },
      {
        weekday: "Sat",
        Low: 130,
        Medium: 240,
        High: 210,
      },
      {
        weekday: "Sun",
        Low: 170,
        Medium: 300,
        High: 240,
      },
    ],
  },
];

export default function SalesPerformance() {
  return <BarChartCard barChartProps={data[0]} />;
}

const formatWeekday = (weekday: string) => {
  const day =
    {
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
      Sun: 0,
    }[weekday] ?? 0;

  return new Intl.DateTimeFormat("en-US", {weekday: "long"}).format(new Date(2024, 0, day));
};

const BarChartCard = React.forwardRef<
  HTMLDivElement,
  Omit<CardProps, "children"> & {
    barChartProps: BarChartProps;
  }
>(
  (
    {className, barChartProps: {title, value, unit, categories, color, chartData, sales, ...props}},
    ref,
  ) => {
    return (
      <Card
        ref={ref}
        className={cn(
          "mt-2 w-full border border-transparent pb-4 dark:border-default-100 sm:mt-0 sm:flex-1",
          className,
        )}
        {...props}
      >
        <div className="flex flex-col p-4">
          <div className="flex items-center justify-between gap-x-2">
            <dt>
              <h3 className="text-large font-bold text-default-900">{title}</h3>
            </dt>
            <div className="flex items-center justify-end sm:w-40 sm:flex-none">
              <Select
                aria-label="Time Range"
                classNames={{
                  trigger: "min-w-[100px] min-h-7 h-7",
                  value: "text-tiny !text-default-500",
                  selectorIcon: "text-default-500",
                  popoverContent: "min-w-[120px]",
                }}
                defaultSelectedKeys={["last-2-weeks"]}
                listboxProps={{
                  itemClasses: {
                    title: "text-tiny",
                  },
                }}
                placeholder="Last 2 weeks"
                size="sm"
              >
                <SelectItem key="last-2-weeks">Last 2 weeks</SelectItem>
              </Select>
            </div>
          </div>
          <dd className="mt-6 flex flex-wrap justify-between gap-y-6">
            {sales.map((item, index) => (
              <Card key={item.title} className="rounded-none border-none" shadow="none">
                <CardBody className="p-0">
                  <div className="flex items-center justify-between gap-1">
                    <h3 className="text-lg font-semibold text-default-700 sm:text-xl">
                      {item.value}
                    </h3>
                    <div className="flex items-center">
                      <div
                        className={cn(
                          "flex items-start gap-1 text-xs font-medium sm:font-semibold",
                          {
                            "text-success": item.isPositive,
                            "text-danger": !item.isPositive,
                          },
                        )}
                      >
                        <Icon
                          className={cn({
                            "text-success-300": item.isPositive,
                            "text-danger-300": !item.isPositive,
                          })}
                          height={16}
                          icon={item.isPositive ? arrowRightUpIcon : arrowRightDownIcon}
                          width={16}
                        />
                        {item.change}%
                      </div>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-default-500">{item.title}</span>
                </CardBody>
              </Card>
            ))}
          </dd>
        </div>

        <ResponsiveContainer
          className="mt-2 [&_.recharts-surface]:outline-none"
          height={216}
          width="100%"
        >
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 20,
              right: 14,
              left: -8,
              bottom: 5,
            }}
          >
            <XAxis
              dataKey="weekday"
              style={{fontSize: "var(--heroui-font-size-tiny)"}}
              tickLine={false}
            />
            <YAxis
              axisLine={false}
              style={{fontSize: "var(--heroui-font-size-tiny)"}}
              tickLine={false}
            />
            <Tooltip
              content={({label, payload}) => (
                <div className="flex h-auto min-w-[120px] items-center gap-x-2 rounded-medium bg-background p-2 text-tiny shadow-small">
                  <div className="flex w-full flex-col gap-y-1">
                    <span className="font-medium text-foreground">{formatWeekday(label)}</span>
                    {payload?.map((p, index) => {
                      const name = p.name;
                      const value = p.value;
                      const category = categories.find((c) => c.toLowerCase() === name) ?? name;

                      return (
                        <div key={`${index}-${name}`} className="flex w-full items-center gap-x-2">
                          <div
                            className="h-2 w-2 flex-none rounded-full"
                            style={{
                              backgroundColor: `hsl(var(--heroui-${color}-${(index + 1) * 200}))`,
                            }}
                          />
                          <div className="flex w-full items-center justify-between gap-x-2 pr-1 text-xs text-default-700">
                            <span className="text-default-500">{category}</span>
                            <span className="font-mono font-medium text-default-700">{value}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              cursor={false}
            />
            {categories.map((category, index) => (
              <Bar
                key={`${category}-${index}`}
                animationDuration={450}
                animationEasing="ease"
                barSize={24}
                dataKey={category}
                fill={`hsl(var(--heroui-${color}-${(index + 1) * 200}))`}
                radius={index === categories.length - 1 ? [4, 4, 0, 0] : 0}
                stackId="bars"
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </Card>
    );
  },
);

BarChartCard.displayName = "BarChartCard";

import React from "react";
import {Icon} from "@iconify/react/dist/offline";
import arrowRightUpIcon from "@iconify/icons-solar/arrow-right-up-linear";
import arrowRightDownIcon from "@iconify/icons-solar/arrow-right-down-linear";
import {Card, CardBody} from "@heroui/card";
import {cn} from "@heroui/theme";

interface StatsCardProps {
  title: string;
  value: string;
  change: number;
  isPositive: boolean;
}

export default function StatsCard({title, value, change, isPositive}: StatsCardProps) {
  return (
    <Card className="border-none" shadow="sm">
      <CardBody className="p-4">
        <p className="p-1.5 text-sm text-default-500">{title}</p>
        <div className="flex items-center justify-between">
          <h3 className="mt-2 text-2xl font-semibold text-default-700">{value}</h3>
          <div className="mt-2 flex items-center">
            <div
              className={`flex items-center rounded-xl px-1.5 py-2 text-xs font-semibold ${
                isPositive ? "bg-success-100 text-success" : "bg-danger-100 text-danger"
              }`}
            >
              <Icon
                className={cn("mr-1 text-xs", {
                  "text-success-300": isPositive,
                  "text-danger-300": !isPositive,
                })}
                height={20}
                icon={isPositive ? arrowRightUpIcon : arrowRightDownIcon}
                width={20}
              />
              {change}%
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

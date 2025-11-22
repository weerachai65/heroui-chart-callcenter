import React from "react";
import {Icon} from "@iconify/react/dist/offline";
import arrowRightUpIcon from "@iconify/icons-solar/arrow-right-up-linear";
import arrowRightDownIcon from "@iconify/icons-solar/arrow-right-down-linear";
import {Card, CardBody} from "@heroui/card";
import {cn} from "@heroui/theme";

interface StatusCardProps {
  title: string;
  value: string | number;
  change?: number;
  isPositive?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export default function StatusCard({
  title,
  value,
  change,
  isPositive = true,
  icon,
  className
}: StatusCardProps) {
  const displayValue = typeof value === 'number' ? value.toLocaleString() : value;

  return (
    <Card className={cn("border-none", className)} shadow="sm">
      <CardBody className="p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-default-500">{title}</p>
          {icon && <div className="text-primary">{icon}</div>}
        </div>
        <div className="flex items-center justify-between">
          <h3 className="mt-2 text-2xl font-semibold text-default-700">
            {displayValue}
          </h3>
          {change !== undefined && (
            <div className="mt-2 flex items-center">
              <div
                className={cn(
                  "flex items-center rounded-xl px-1.5 py-2 text-xs font-semibold",
                  isPositive ? "bg-success-100 text-success" : "bg-danger-100 text-danger"
                )}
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
                {Math.abs(change)}%
              </div>
            </div>
          )}
        </div>
      </CardBody>
    </Card>
  );
}

import React from "react";
import {Chip} from "@heroui/chip";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: { label: string; color?: "success" | "warning" | "danger" | "primary" };
  actions?: React.ReactNode;
}

export default function PageHeader({ title, subtitle, badge, actions }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">{title}</h1>
          {badge && (
            <Chip color={badge.color} size="sm" variant="flat">
              {badge.label}
            </Chip>
          )}
        </div>
        {subtitle && <p className="mt-1 text-sm text-default-500">{subtitle}</p>}
      </div>
      {actions && <div>{actions}</div>}
    </div>
  );
}

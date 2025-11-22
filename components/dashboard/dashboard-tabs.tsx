"use client";
import * as React from "react";
import {Tab, Tabs} from "@heroui/tabs";
import {Button} from "@heroui/button";
import {Icon} from "@iconify/react/dist/offline";
import CalendarIcon from "@iconify/icons-solar/calendar-outline";
import RefreshIcon from "@iconify/icons-solar/refresh-linear";
import ImportIcon from "@iconify/icons-solar/import-linear";
import {Select, SelectItem} from "@heroui/select";

import OverviewContent from "@/components/dashboard/overview/overview-content";

export default function DashboardTabs() {
  return (
    <section>
      <div className="mt-6 sm:mt-8 sm:flex sm:items-start sm:justify-between">
        <Tabs
          aria-label="Dashboard sections"
          classNames={{
            base: "w-full sm:w-auto",
            tabList: "w-full sm:w-auto",
          }}
          size="lg"
        >
          <Tab key="overview" title="Overview" />
          <Tab key="order" title="Order" />
          <Tab key="sales" title="Sales" />
        </Tabs>
        <div className="mt-4 flex items-center justify-between sm:mt-0 sm:gap-2">
          <div className="flex gap-2 sm:flex-row-reverse">
            <Select
              className="max-w-xs sm:w-[152px]"
              selectedKeys={["monthly"]}
              startContent={<Icon height={20} icon={CalendarIcon} width={20} />}
            >
              <SelectItem key="monthly">Monthly</SelectItem>
            </Select>
            <Button isIconOnly size="md" variant="flat">
              <Icon className="text-default-foreground" height={20} icon={RefreshIcon} width={20} />
            </Button>
          </div>
          <Button
            color="primary"
            size="md"
            startContent={
              <Icon className="text-primary-foreground" height={20} icon={ImportIcon} width={20} />
            }
            variant="solid"
          >
            Download
          </Button>
        </div>
      </div>
      {/*  dashboard content*/}
      <OverviewContent />
    </section>
  );
}

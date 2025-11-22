"use client";
import * as React from "react";
import {Tab, Tabs} from "@heroui/tabs";

import ProfileSetting from "@/components/settings/profile-setting";
import AppearanceSetting from "@/components/settings/appearance-setting";
import AccountSetting from "@/components/settings/account-setting";
import BillingSetting from "@/components/settings/billing-setting";

export default function SettingsContent() {
  return (
    <Tabs
      fullWidth
      classNames={{
        base: "mt-6",
        cursor: "bg-content1 dark:bg-content1",
        panel: "w-full p-0 pt-4",
      }}
    >
      <Tab key="profile" title="Profile">
        <ProfileSetting />
      </Tab>
      <Tab key="appearance" title="Appearance">
        <AppearanceSetting />
      </Tab>
      <Tab key="account" title="Account">
        <AccountSetting />
      </Tab>
      <Tab key="billing" title="Billing">
        <BillingSetting />
      </Tab>
    </Tabs>
  );
}

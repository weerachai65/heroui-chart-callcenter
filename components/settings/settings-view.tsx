import * as React from "react";

import SettingsHeader from "@/components/settings/settings-header";
import SettingsContent from "@/components/settings/settings-content";

export default function SettingsView() {
  return (
    <div className="mt-16 w-full max-w-2xl flex-1 sm:mt-6">
      <SettingsHeader />
      <SettingsContent />
    </div>
  );
}

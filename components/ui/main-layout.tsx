"use client";

import React from "react";
import {usePathname} from "next/navigation";

import SidebarSection from "@/components/home/sidebar-section";

export default function MainLayout({children}: {children: React.ReactNode}) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/login";

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="h-dvh w-full sm:flex">
      <SidebarSection />
      <main className="min-h-dvh w-full overflow-y-auto overflow-x-hidden p-6 sm:flex-1 sm:pt-4">
        {children}
      </main>
    </div>
  );
}

"use client";
import * as React from "react";
import { Button } from "@heroui/button";
import { Icon } from "@iconify/react/dist/offline";
import magnifierIcon from "@iconify/icons-solar/magnifer-outline";
import bellIcon from "@iconify/icons-solar/bell-outline";
import userPlusIcon from "@iconify/icons-solar/user-plus-outline";
import { useSession } from "next-auth/react";

export default function DashboardHeader() {
  const { data: session } = useSession();
  const userName = session?.user?.name || "";
  const userImage = session?.user?.image as string | undefined | null;

  // สร้าง initials ถ้าไม่มีรูป
  const initials = userName
    .split(" ")
    .map((s: string) => s.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  // dynamic greeting (optional)
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <header className="flex items-center justify-end sm:justify-between">
      <h1 className="hidden text-2xl font-semibold text-default-900 sm:block">
        {`${greeting}, ${userName}`}
      </h1>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Button isIconOnly size="md" variant="flat">
            <Icon className="text-default-foreground" height={20} icon={magnifierIcon} width={20} />
          </Button>
          <Button isIconOnly size="md" variant="flat">
            <Icon className="text-default-foreground" height={20} icon={bellIcon} width={20} />
          </Button>
          <Button
            size="md"
            startContent={
              <Icon className="text-default-foreground" height={20} icon={userPlusIcon} width={20} />
            }
            variant="flat"
          >
            Invite
          </Button>
        </div>

        {/* Avatar */}
        <div className="flex items-center">
          {userImage ? (
            <img
              src={userImage}
              alt={userName}
              className="w-10 h-10 rounded-full object-cover border border-default-200"
              onError={(e) => {
                // ถ้ารูปโหลดไม่สำเร็จ ให้ fallback เป็น initials
                const el = e.currentTarget as HTMLImageElement;
                el.style.display = "none";
                const parent = el.parentElement;
                if (parent) {
                  const fallback = document.createElement("div");
                  fallback.className =
                    "w-10 h-10 rounded-full bg-default-200 flex items-center justify-center text-sm font-medium text-default-900";
                  fallback.textContent = initials;
                  parent.appendChild(fallback);
                }
              }}
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-default-200 flex items-center justify-center text-sm font-medium text-default-900">
              {initials}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

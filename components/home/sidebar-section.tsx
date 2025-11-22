"use client";
import * as React from "react";
import { Spacer } from "@heroui/spacer";
import { Avatar } from "@heroui/avatar";
import { ScrollShadow } from "@heroui/scroll-shadow";
import { Button } from "@heroui/button";
import { Icon } from "@iconify/react/dist/offline";
import { Card, CardBody, CardFooter } from "@heroui/card";
import { usePathname, useRouter } from "next/navigation";
import { useDisclosure } from "@heroui/use-disclosure";
import roundAltArrowLeftLine from "@iconify/icons-solar/round-alt-arrow-left-line-duotone";
import infoCircleLine from "@iconify/icons-solar/info-circle-line-duotone";
import minusCircleLineDuotone from "@iconify/icons-solar/minus-circle-line-duotone";
import hamburgerMenuIcon from "@iconify/icons-solar/hamburger-menu-linear";
import { useSession, signOut } from "next-auth/react";

import { AcmeIcon } from "@/components/ui/acme";
import SidebarDrawer from "@/components/ui/sidebar-drawer";
import Sidebar from "@/components/ui/sidebar";
import { sidebarItems } from "@/components/ui/sidebar-items";

export default function SidebarSection() {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const currentPath = pathname.split("/")?.[1] || "dashboard";

  const handleLogout = async () => {
    await signOut({ redirect: true, callbackUrl: "/login" });
  };

  // user info
  const userName = session?.user?.name || "Guest";
  const userRole = session?.user?.role || "User";
  const userImage = session?.user?.image as string | null | undefined;
  const positionName = (session?.user as any)?.positionname || userRole || "User";

  // initials fallback
  const initials = userName
    .split(" ")
    .map((s: string) => s.charAt(0))
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const content = (
    <div className="relative flex h-full w-72 flex-1 flex-col rounded-medium bg-default-100 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 px-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground">
            <AcmeIcon className="text-background" />
          </div>
          <span className="text-small font-bold uppercase text-foreground">Acme</span>
        </div>
        <Button
          className="size-auto min-w-0 bg-transparent p-0"
          isIconOnly={true}
          onPress={() => onClose()}
        >
          <Icon className="sm:hidden" icon={roundAltArrowLeftLine} width={24} />
        </Button>
      </div>
      <Spacer y={8} />
      <div className="flex items-center gap-3 px-3">
        {/* ใช้รูปจาก session.user.image ถ้ามี ถ้าไม่มีใช้ initials */}
        {userImage ? (
          // ถ้า Avatar component รองรับ src ก็ใช้แบบนี้
          <Avatar isBordered size="sm" src={userImage} alt={userName} />
        ) : (
          <Avatar isBordered size="sm" name={userName} />
        )}

        <div className="flex flex-col">
          <p className="text-small font-medium text-default-600">{userName}</p>
          <p className="text-tiny text-default-400">{positionName}</p>
        </div>
      </div>

      <ScrollShadow className="-mr-6 h-full max-h-full py-6 pr-6">
        <Sidebar
          defaultSelectedKey="dashboard"
          iconClassName="group-data-[selected=true]:text-default-900"
          itemClasses={{
            base:
              "data-[selected=true]:bg-default-200 dark:data-[selected=true]:bg-default-200 data-[hover=true]:bg-default-300/20 dark:data-[hover=true]:bg-default-200/40",
            title:
              "group-data-[selected=true]:text-primary-foreground group-data-[selected=true]:text-default-900",
          }}
          items={sidebarItems}
          selectedKeys={[currentPath]}
        />
      </ScrollShadow>

      <div className="mt-auto flex flex-col">
        <Button
          fullWidth
          className="justify-start text-default-500 data-[hover=true]:text-foreground"
          startContent={<Icon className="text-default-500" icon={infoCircleLine} width={24} />}
          variant="light"
        >
          Help & Information
        </Button>
        <Button
          className="justify-start text-default-500 data-[hover=true]:text-foreground"
          startContent={
            <Icon
              className="rotate-180 text-default-500"
              icon={minusCircleLineDuotone}
              width={24}
            />
          }
          variant="light"
          onPress={handleLogout}
        >
          Log Out
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <SidebarDrawer className="sm:p-4" isOpen={isOpen} onOpenChange={onOpenChange}>
        {content}
      </SidebarDrawer>
      <Button
        isIconOnly
        className="absolute left-6 top-6 z-10 sm:hidden"
        variant="light"
        onPress={onOpen}
      >
        <Icon className="text-default-500" height={40} icon={hamburgerMenuIcon} width={40} />
      </Button>
    </>
  );
}

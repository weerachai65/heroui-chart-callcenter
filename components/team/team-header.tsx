import * as React from "react";
import {Button} from "@heroui/button";
import {Icon} from "@iconify/react/dist/offline";
import bellIcon from "@iconify/icons-solar/bell-outline";
import {Chip} from "@heroui/chip";
import AddCircleIcon from "@iconify/icons-solar/add-circle-bold";

export default function TeamHeader() {
  return (
    <header>
      <section className="hidden items-center justify-end sm:flex sm:justify-between">
        <div>
          <div className="mt-6 flex items-center gap-2">
            <h1 className="text-3xl font-bold text-default-foreground">Team Members</h1>
            <Chip size="sm" variant="flat">
              50
            </Chip>
          </div>
          <p className="mt-2 text-sm text-default-500">
            Lorem ipsum dolor sit amet consectetur. Scelerisque.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button isIconOnly size="md" variant="flat">
            <Icon className="text-default-foreground" height={20} icon={bellIcon} width={20} />
          </Button>
          <Button color="primary" startContent={<Icon icon={AddCircleIcon} width={20} />}>
            Add Member
          </Button>
        </div>
      </section>
      <div className="sm:hidden">
        <div className="flex justify-end">
          <Button isIconOnly size="md" variant="flat">
            <Icon className="text-default-foreground" height={20} icon={bellIcon} width={20} />
          </Button>
        </div>
        <div className="mt-6 flex items-center gap-2">
          <h1 className="text-3xl font-bold text-default-foreground">Team Members</h1>
          <Chip size="sm" variant="flat">
            50
          </Chip>
        </div>
        <p className="mt-2 text-sm text-default-500">
          Lorem ipsum dolor sit amet consectetur. Scelerisque.
        </p>
        <div className="mt-6">
          <Button color="primary" startContent={<Icon icon={AddCircleIcon} width={20} />}>
            Add Member
          </Button>
        </div>
      </div>
    </header>
  );
}

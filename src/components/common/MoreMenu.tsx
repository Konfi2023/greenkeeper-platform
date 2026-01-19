// icons
import { EllipsisVerticalIcon } from "lucide-react";
// components
import { Button } from "@/components/ui/button";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
// types
import type { FC, MouseEventHandler, PropsWithChildren } from "react";

export const TableMoreMenu: FC<PropsWithChildren> = (props) => {
  const { children } = props;
  return (
    <Menubar
      className={"flex h-10 w-10 items-center justify-center border-none"}
    >
      <MenubarMenu>
        <MenubarTrigger asChild>
          <Button variant={"standard"} size={"icon"}>
            <EllipsisVerticalIcon className={"size-5 text-[#696969]"} />
          </Button>
        </MenubarTrigger>
        <MenubarContent align={"end"}>{children}</MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

interface ITableMoreMenuItemProps {
  onClick?: MouseEventHandler<HTMLDivElement>;
  disabled?: boolean;
}

export const TableMoreMenuItem: FC<
  PropsWithChildren<ITableMoreMenuItemProps>
> = (props) => {
  const { children, disabled, onClick } = props;
  return (
    <MenubarItem
      onClick={onClick!}
      className={
        "flex w-full flex-row items-center justify-start gap-2 cursor-pointer"
      }
      disabled={disabled}
    >
      {children}
    </MenubarItem>
  );
};

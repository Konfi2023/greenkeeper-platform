import { FC, ReactNode, useState, MouseEvent } from "react";
import Image from "next/image";
import { useLocalization } from "@/hooks/useLocalization";

interface CollapseProps {
  action: ReactNode;
  title: string;
  description: string;
}

export const Collapse: FC<CollapseProps> = (props) => {
  const { action, title, description } = props;

  const [collapsed, setCollapsed] = useState(true);
  const { t } = useLocalization();

  function handleToggleCollapsed(event: MouseEvent<HTMLDivElement>) {
    event.preventDefault();
    setCollapsed(!collapsed);
  }

  return (
    <div
      className={
        "w-100 py-4 px-2 border cursor-pointer max-tablet:px-1 max-tablet:py-2"
      }
      onClick={(e) => handleToggleCollapsed(e)}
    >
      <div className={"w-100 flex items-center justify-between"}>
        <div className={"flex items-start"}>
          <Image
            src={"/assets/icon/plus.svg"}
            alt={"collapse-icon"}
            width={24}
            height={24}
          />

          <h3
            className={
              "text-lg text-black font-bold max-tablet:text-md max-tablet:font-semibold"
            }
          >
            {t(title)}
          </h3>
        </div>
        {action}
      </div>
      <div
        className={"px-4 transition-all"}
        style={{ height: collapsed ? 0 : "fit-content" }}
      >
        {!collapsed && (
          <p
            className={"text-sm text-gray-700 font-light"}
            style={{ opacity: collapsed ? 0 : 1 }}
          >
            {t(description)}
          </p>
        )}
      </div>
    </div>
  );
};

import { FC } from "react";
import clsx from "clsx";

interface DividerProps {
  className?: string;
}
export const Divider: FC<DividerProps> = (props) => {
  const { className } = props;
  return <div className={clsx(className, "h-[1px] w-full bg-primary my-4")} />;
};

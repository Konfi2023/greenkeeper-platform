import clsx from "clsx";
import { FC } from "react";
import { ClassName } from "postcss-selector-parser";

interface SkeletonProps {
  className?: ClassName | string;
  width?: string;
  height?: string;
}

export const Skeleton: FC<SkeletonProps> = (props) => {
  const { className, height, width } = props;
  return (
    <div
      className={clsx(
        className,
        height ? `h-[${height}]` : "",
        width ? `w-[${width}]` : "w-full",
        "bg-slate-300 animate-pulse rounded",
      )}
    ></div>
  );
};

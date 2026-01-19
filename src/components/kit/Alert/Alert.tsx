// types
import type { FC, PropsWithChildren } from "react";

interface AlertProps {
  variant: "primary";
}

export const Alert: FC<PropsWithChildren<AlertProps>> = (props) => {
  const { children, variant } = props;
  return (
    <div className={"w-full py-4 px-8 bg-primary rounded-md"}>
      <p className={"text-dark text-sm font-normal text-center"}>{children}</p>
    </div>
  );
};

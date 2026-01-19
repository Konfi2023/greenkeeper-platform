import { FC, PropsWithChildren } from "react";
import clsx from "clsx";
import { Loader } from "lucide-react";
import { Button, ButtonProps } from "@/components/ui/button";

interface ILoadingButtonProps extends ButtonProps {
  loading: boolean;
}
export const LoadingButton: FC<PropsWithChildren<ILoadingButtonProps>> = (
  props,
) => {
  const { children, loading, className, disabled, ...otherProps } = props;
  return (
    <Button
      disabled={loading || disabled}
      className={clsx(
        "rounded py-2 w-full",
        className,
        loading || disabled
          ? "bg-gray-400 text-gray-600 pointer-events-none flex justify-center items-center"
          : "bg-primary text-light",
      )}
      {...otherProps}
    >
      {loading ? <Loader className={"animate-spin"} /> : children}
    </Button>
  );
};

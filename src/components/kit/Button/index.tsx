import React, {
  DetailedHTMLProps,
  FC,
  HTMLAttributes,
  PropsWithChildren,
} from "react";

interface ButtonProps
  extends DetailedHTMLProps<
    HTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  type: HTMLButtonElement["type"];
  loading?: boolean;
  disabled?: boolean;
}

export const Button: FC<PropsWithChildren<ButtonProps>> = (props) => {
  const { children, type, disabled, className, loading, ...otherProps } = props;
  return (
    <button
      type={type}
      {...otherProps}
      disabled={loading || disabled}
      className={`rounded-[20px] bg-[#99B67C] hover:bg-[#70924F] py-[16px] px-[20px] text-white ${className} disabled:bg-[#C8C8C8]`}
    >
      {loading ? (
        <div className="flex flex-row justify-center items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-slate-400 animate-bounce [animation-delay:.3s]"></div>
          <div className="w-4 h-4 rounded-full bg-slate-400 animate-bounce [animation-delay:.1s]"></div>
          <div className="w-4 h-4 rounded-full bg-slate-400 animate-bounce [animation-delay:.3s]"></div>
        </div>
      ) : (
        children
      )}
    </button>
  );
};

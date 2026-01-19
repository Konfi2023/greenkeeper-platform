import { FC } from "react";

interface SwitchProps {
  checked?: boolean;
  onToggle?: () => void;
}

export const Switch: FC<SwitchProps> = (props) => {
  const { checked, onToggle } = props;
  return (
    <div
      className={
        "w-[46px] p-0.5 h-[25px] rounded-full bg-gray-300 cursor-pointer relative"
      }
      style={{ backgroundColor: checked ? "#4b583d" : "#d1d5db" }}
      onClick={onToggle}
    >
      <div
        className={"h-100 w-auto aspect-square rounded-full transition-all"}
        style={{
          transform: `translateX(${checked ? "100%" : "0"})`,
          backgroundColor: checked ? "#99B67C" : "#374151",
        }}
      ></div>
    </div>
  );
};

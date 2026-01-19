import { MinusIcon, PlusIcon } from "@heroicons/react/16/solid";
import { ChangeEventHandler, FC } from "react";
import clsx from "clsx";

interface ICounterProps {
  onIncrease: () => void;
  onDecrease: () => void;
  onChange?: ChangeEventHandler<HTMLInputElement> | undefined;
  counter: number;
  disabled?: boolean;
  max?: number;
  inputDisabled?: boolean;
}

export const Counter: FC<ICounterProps> = (props) => {
  const { onIncrease, onDecrease, onChange, counter, disabled } = props;

  return (
    <div
      className={clsx(
        "flex justify-center items-center gap-2 max-tablet:w-full"
      )}
    >
      <MinusIcon
        onClick={onDecrease}
        className={clsx(
          "size-4 text-red-500 cursor-pointer",
          "max-tablet:size-5"
        )}
      />

      <input
        value={counter}
        type={"number"}
        onChange={(event) => {
          if (event.target.valueAsNumber.toString().includes(".")) {
            event.preventDefault();
          } else {
            if (onChange) onChange(event);
          }
        }}
        onClick={(e) => e.currentTarget.select()}
        className={
          "bg-transparent w-full text-center max-w-20 py-1 rounded border border-primary text-lg font-bold text-primary flex items-center justify-center select-none outline-0 max-tablet:flex-1 max-tablet:max-w-full"
        }
        pattern="[0-9]*"
        min={0}
        disabled={disabled}
      />

      <PlusIcon
        onClick={onIncrease}
        className={clsx("size-4 text-primary cursor-pointer", {
          "pointer-events-none grayscale-[0.9]": disabled,
        })}
      />
    </div>
  );
};

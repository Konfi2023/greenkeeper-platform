import { Field, Label, Switch as HeadlessSwitch } from "@headlessui/react";
import { FC } from "react";

export interface SwitchProps {
  label?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const Switch: FC<SwitchProps> = (props) => {
  const { onChange, label, checked } = props;
  return (
    <Field className={"flex flex-row items-center gap-2 max-tablet:gap-1"}>
      {<Label className={"text-xs text-gray-700 font-semibold"}>{label}</Label>}

      <HeadlessSwitch
        checked={checked}
        onChange={onChange}
        className="group relative flex h-7 w-14 max-tablet:w-7 max-tablet:h-4 border border-[#E4E4E4] cursor-pointer rounded-full bg-white/10 transition-colors duration-200 ease-in-out focus:outline-none data-[focus]:outline-1 data-[focus]:outline-white data-[checked]:bg-white/10"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none my-auto translate-x-1 max-tablet:translate-x-0.5 inline-block size-5 max-tablet:size-3 rounded-full bg-gray-500 ring-0 shadow-lg transition duration-200 ease-in-out group-data-[checked]:translate-x-[30px] max-tablet:group-data-[checked]:translate-x-[12px] group-data-[checked]:bg-primary"
        />
      </HeadlessSwitch>
    </Field>
  );
};

import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  ComboboxProps,
  Description,
  Field,
  Label,
} from "@headlessui/react";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
import { FC, useState } from "react";
import clsx from "clsx";
import { cn } from "@/lib/utils";

export interface ComboBoxProps extends ComboboxProps<any, any> {
  options: { value: string; label: string }[];
  label?: string;
  multiple?: boolean;
  error?: boolean;
  description?: string;
  containerClassName?: string;
  disabledAutoComplete?: boolean;
}

export const ComboBox: FC<ComboBoxProps> = (props) => {
  const {
    options,
    label,
    description,
    error,
    multiple,
    onChange,
    value,
    containerClassName,
    disabledAutoComplete = false,
    ...otherProps
  } = props;

  const [query, setQuery] = useState("");

  const filterOptions =
    query === ""
      ? options
      : options?.filter(({ label }) => {
          return label?.toLowerCase()?.includes(query?.toLowerCase());
        });

  return (
    <Field className={cn("w-full mx-auto relative", containerClassName)}>
      {label && (
        <Label className="text-xs font-medium text-primary-dark">{label}</Label>
      )}
      <Combobox
        as={"div"}
        value={value}
        onChange={(value: any) => onChange && onChange(value)}
        onClose={() => setQuery("")}
        multiple={multiple}
        data-headlessui-state
        {...otherProps}
      >
        <div className="relative">
          <ComboboxInput
            className={
              "w-full rounded-lg border border-[#E4E4E7] bg-white/5 py-1.5 pr-8 pl-3 text-sm/6 text-dark focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25"
            }
            placeholder={label}
            displayValue={(option: { value: string; label: string }) =>
              option?.label
            }
            readOnly={disabledAutoComplete}
            onChange={(event) => {
              setQuery(event.target.value);
            }}
          />
          <ComboboxButton className="group absolute inset-y-0 right-0 px-2.5">
            <ChevronDownIcon className="size-4 fill-[#E4E4E7]" />
          </ComboboxButton>
        </div>

        <ComboboxOptions
          anchor="bottom start"
          transition
          className={
            "w-[var(--input-width)] max-h-[200px] overflow-hidden bg-white rounded-xl border border-[#] p-1 [--anchor-gap:var(--spacing-1)] empty:invisible transition duration-100 ease-in data-[leave]:data-[closed]:opacity-0"
          }
        >
          {filterOptions?.map((option) => (
            <ComboboxOption
              key={option.value}
              value={option}
              className="group flex cursor-default items-center gap-2 rounded-lg py-1.5 px-3 select-none"
            >
              <CheckIcon className="invisible size-5 fill-dark group-data-[selected]:visible" />
              <div className="text-sm/6 text-dark">{option.label}</div>
            </ComboboxOption>
          ))}
        </ComboboxOptions>
      </Combobox>
      {error && (
        <Description
          className={clsx(
            "text-xs font-light text-red-500 absolute top-full first-letter:capitalize"
          )}
        >
          {description}
        </Description>
      )}
    </Field>
  );
};

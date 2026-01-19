// component
import { Checkbox, Description, Field, Label } from "@headlessui/react";
// hooks
import { useField } from "formik";
// types
import type { FC } from "react";
import type { CheckboxProps } from "@headlessui/react";
import Link from "next/link";

interface FormikCheckboxProps extends Omit<CheckboxProps, "onChange"> {
  label?: string;
  link?: string;
}

export const FormikCheckbox: FC<FormikCheckboxProps> = (props) => {
  const { label, link, name, ...otherProps } = props;

  const [field, meta, helper] = useField(name!);
  const hasError = meta && meta.touched && meta.error;
  const { setValue } = helper;

  return (
    <Field>
      <div className={"flex gap-2"}>
        <Checkbox
          {...field}
          {...otherProps}
          checked={field.checked}
          onChange={setValue}
          className="group block cursor-pointer size-4 rounded-sm border bg-white data-[checked]:bg-primary aspect-square"
        >
          <svg
            className="stroke-white opacity-0 group-data-[checked]:opacity-100"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M3 8L6 11L11 3.5"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Checkbox>
        {label &&
          (link ? (
            <Link
              href={link}
              target={"_blank"}
              className={"text-xs text-primary underline"}
            >
              {label}
            </Link>
          ) : (
            <Label className={"text-xs text-dark"}>{label}</Label>
          ))}
      </div>
      {hasError && (
        <Description
          className={
            "text-xs font-light text-red-500 mt-1 first-letter:capitalize"
          }
        >
          {meta.error}
        </Description>
      )}
    </Field>
  );
};

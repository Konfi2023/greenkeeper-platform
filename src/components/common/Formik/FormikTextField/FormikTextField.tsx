// hooks
import { useState } from "react";
import { useField } from "formik";
// components
import { Description, Field, Input, Label, Textarea } from "@headlessui/react";
// types
import type { FC } from "react";
import clsx from "clsx";
import { cn } from "@/lib/utils";

interface FormikTextFieldProps {
  password?: boolean;
  label?: string;
  name: string;
  placeholder?: string;
  multiline?: boolean;
  type?: HTMLInputElement["type"];
  disabled?: boolean;
  className?: string;
  containerClassName?: string;
  min?: number;
  max?: number;
}

export const FormikTextField: FC<FormikTextFieldProps> = (props) => {
  const {
    name,
    password,
    label,
    disabled,
    type,
    multiline,
    placeholder,
    className,
    containerClassName,
    min,
    max,
  } = props;

  const [showPassword, setShowPassword] = useState(false);
  const [field, meta] = useField(name as string);

  // function handleTogglePassword() {
  //   setShowPassword(!showPassword);
  // }

  const hasError = meta && meta.touched && meta.error;
  const passwordConfig = {
    ...(password && {
      type: showPassword ? "text" : "password",
    }),
  };

  return (
    <Field className={cn("w-full relative", containerClassName)}>
      <Label className="text-xs font-medium text-primary-dark">{label}</Label>
      {multiline ? (
        <Textarea
          {...field}
          placeholder={placeholder}
          className={
            "mt-1 block w-full rounded-lg resize-none border border-[#E4E4E7] bg-white/5 py-1.5 px-3 text-sm/6 text-[#2D2D2D] focus:border focus:outline-none focus:border-dark data-[focus]:border data-[focus]:outline-none data-[focus]:border-dark"
          }
          disabled={disabled}
          rows={3}
        />
      ) : (
        <Input
          type={type ? type : "text"}
          {...field}
          {...passwordConfig}
          placeholder={placeholder}
          className={cn(
            "my-1 block w-full rounded-lg border border-[#E4E4E7] bg-white/5 py-1.5 px-3 text-sm/6 text-[#2D2D2D] focus:border focus:outline-none focus:border-dark data-[focus]:border data-[focus]:outline-none data-[focus]:border-dark",
            className
          )}
          min={min ?? 0}
          max={max ?? undefined}
          disabled={disabled}
          step={'any'}
        />
      )}
      {hasError && (
        <Description
          className={clsx(
            "text-xs font-light text-red-500 absolute top-full first-letter:capitalize"
          )}
        >
          {meta.error}
        </Description>
      )}
    </Field>
  );
};

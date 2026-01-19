// import { DatePicker, TDatePickerProps } from "@/components/ui/datepicker";
// import { FC } from "react";
// import { useField } from "formik";
// import { Label } from "@/components/ui/label";
// import { cn } from "@/lib/utils";
// import { Description } from "@headlessui/react";
// import clsx from "clsx";
//
//
// export const FormikDatepicker: FC<IFormikDatepickerProps & TDatePickerProps> = (
//   props,
// ) => {
//   const { name, label, ...otherProps } = props;
//
//   const [field, meta, helper] = useField(name);
//
//   const { setValue } = helper;
//   const hasError = Boolean(meta && meta.error && meta.touched);
//
//   return (
//     <div className={"relative flex w-full flex-col items-start gap-2"}>
//       {label && (
//         <Label
//           htmlFor={"input"}
//           className={cn("text-xs font-medium text-primary-dark")}
//         >
//           {label}
//         </Label>
//       )}
//       <DatePicker
//         type={"single"}
//         date={field.value}
//         onDateChange={(newDate) => setValue(newDate)}
//         className={cn({
//           "ring-2 ring-error ring-offset-2": hasError,
//         })}
//         {...otherProps}
//       />
//       {hasError && (
//         <Description
//           className={clsx(
//             "text-xs font-light text-red-500 absolute top-full mt-0.5 first-letter:capitalize",
//           )}
//         >
//           {meta.error}
//         </Description>
//       )}
//     </div>
//   );
// };

import DatePicker, {
  CalendarProps,
  DateObject,
  DatePickerProps,
} from "react-multi-date-picker";
import { useField } from "formik";
import { FC } from "react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { useLocalization } from "@/hooks/useLocalization";

interface IFormikDatepickerProps extends DatePickerProps {
  name: string;
  label?: string;
  minDate?: string | number | Date | DateObject;
}

export const FormikDatepicker: FC<IFormikDatepickerProps> = (props) => {
  const { name, label, minDate, ...otherProps } = props;
  const { t } = useLocalization();
  const [field, meta, helper] = useField(name);
  const { setValue } = helper;

  const hasError = meta && meta.touched && meta.error;

  return (
    <div className={"relative flex w-full flex-col items-start gap-2"}>
      {label && (
        <Label className={"text-xs font-medium text-primary-dark"}>
          {label}
        </Label>
      )}

      <DatePicker
        value={new Date(field.value)}
        onChange={(e) => {
          setValue(e?.toDate().toISOString());
        }}
        containerClassName={"w-full rounded"}
        inputClass={cn(
          "block w-full rounded-lg border border-border bg-white/5 py-1.5 px-3 text-sm/6 text-[#2D2D2D] focus:border focus:outline-none focus:border-dark data-[focus]:border data-[focus]:outline-none data-[focus]:border-dark"
        )}
        className={"green rmdp-mobile"}
        zIndex={100001}
        minDate={minDate}
        {...otherProps}
        mobileLabels={{
          CANCEL: t("close"),
          OK: t("ok"),
        }}
      />
      {hasError && (
        <p
          className={cn(
            "text-xs font-light text-red-500 absolute top-full mt-0.5 first-letter:capitalize"
          )}
        >
          {meta.error}
        </p>
      )}
    </div>
  );
};

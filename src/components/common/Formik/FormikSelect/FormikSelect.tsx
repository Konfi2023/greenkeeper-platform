import { ComboBox, ComboBoxProps } from "@/components/kit/ComboBox";
import { FC } from "react";
import { useField } from "formik";

interface FormikSelectProps extends ComboBoxProps {
  name: string;
  className?: string;
}

export const FormikSelect: FC<FormikSelectProps> = (props) => {
  const { options, label, name, className, ...otherProps } = props;

  const [field, meta, helper] = useField(name);
  const { setValue } = helper;
  const hasError = Boolean(meta && meta.touched && meta.error);

  return (
    <ComboBox
      {...field}
      {...otherProps}
      options={options}
      label={label}
      value={field.value}
      // @ts-ignore
      description={meta.error?.value}
      error={hasError as boolean}
      onChange={(newValue) => setValue(newValue)}
      containerClassName={className}
    />
  );
};

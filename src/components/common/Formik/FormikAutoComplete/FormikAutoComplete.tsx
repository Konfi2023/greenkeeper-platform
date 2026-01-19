// @mui
// import Autocomplete from "@mui/material/Autocomplete";
// import TextField from "@mui/material/TextField";
// formik
import { useField } from "formik";
// types
// import type { AutocompleteProps } from "@mui/material/Autocomplete";
import type { FC } from "react";

interface FormikAutoCompleteProps {
  // extends Omit<
  //   AutocompleteProps<any, any, any, any>,
  //   "renderInput" | "options" | "onChange" | "value"
  // >
  name: string;
  label?: string;
  options: readonly any[];
}

export const FormikAutoComplete: FC<FormikAutoCompleteProps> = (props) => {
  // const { name, label, options, loading, ...otherProps } = props;
  //
  // const [field, meta, helper] = useField(name);
  // const { setValue } = helper;
  // const hasError = meta && meta.touched && meta.error;
  // const errorConfig = {
  //   ...(hasError
  //     ? {
  //         error: true,
  //         helperText: meta.error,
  //       }
  //     : {}),
  // };

  return (
    <></>
    // <Autocomplete
    //   {...field}
    //   {...otherProps}
    //   value={field.value}
    //   onChange={(e, newValue) => setValue(newValue)}
    //   fullWidth
    //   options={options}
    //   loading={loading}
    //   renderInput={(params: any) => (
    //     <TextField
    //       name={name}
    //       label={label}
    //       size={"medium"}
    //       {...errorConfig}
    //       {...params}
    //       // InputProps={
    //       //   {
    //       //     // ...(loading && { endAdornment: <CircularProgress size={24} /> }),
    //       //   }
    //       // }
    //     />
    //   )}
    // />
  );
};

// components
// hooks
import { useFormikContext } from "formik";
// types
import type { FC, PropsWithChildren } from "react"; // <--- PropsWithChildren hinzugefügt
import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// <--- Hier PropsWithChildren ergänzt
interface FormikSubmitButtonProps extends ButtonProps, PropsWithChildren {
  loading?: boolean;
}

export const FormikSubmitButton: FC<FormikSubmitButtonProps> = (props) => {
  const { children, className, loading, ...otherProps } = props;

  const { submitForm, isSubmitting } = useFormikContext();

  return (
    <Button
      disabled={props.disabled}
      type={"submit"}
      className={cn(className, "w-fit rounded px-12 py-2 mx-auto")}
      onClick={submitForm}
      {...otherProps}
    >
      {/* @ts-ignore */}
      {loading || isSubmitting ? (
        <div className="w-full gap-x-2 flex justify-center items-center py-2">
          <div className="w-3 h-3 bg-primary-dark rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-primary-dark rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-primary-dark rounded-full animate-bounce"></div>
        </div>
      ) : (
        children
      )}
    </Button>
  );
};
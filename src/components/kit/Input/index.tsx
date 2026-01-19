import { ChangeEventHandler, FC } from "react";

interface InputProps {
  name?: string;
  placeholder?: string;
  required?: boolean;
  textarea?: boolean;
  value?: string;
  onChange:
    | ChangeEventHandler<HTMLInputElement>
    | ChangeEventHandler<HTMLTextAreaElement>
    | undefined;
  error?: boolean;
}

export const Input: FC<InputProps> = (props) => {
  const { textarea, value, onChange, error, ...otherProps } = props;
  return (
    <div className={"flex flex-col items-start w-100"}>
      {textarea ? (
        <textarea
          {...otherProps}
          value={value}
          // @ts-ignore
          onChange={onChange}
          className={
            "w-full block text-[#1e1e1e] rounded-[20px] text-normal text-[16px] min-h-[200px] px-[20px] py-[8px] outline-none transition-none border border-[#99B67C] resize-none focus:border-2"
          }
          style={{ borderColor: error ? "#ef4444" : "#99B67C" }}
        ></textarea>
      ) : (
        <input
          required={true}
          value={value}
          // @ts-ignore
          onChange={onChange}
          {...otherProps}
          className={
            "w-full block text-[#1e1e1e] rounded-[20px] text-normal text-[16px] h-[60px] px-[20px] py-[8px] outline-none transition-none border border-[#99B67C] focus:border-2"
          }
          style={{ borderColor: error ? "#ef4444" : "#99B67C" }}
        />
      )}
    </div>
  );
};

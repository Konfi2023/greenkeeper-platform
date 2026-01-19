import { useLocalization } from "@/hooks/useLocalization";
import { FC } from "react";

interface CertificateInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const CertificateInput: FC<CertificateInputProps> = (props) => {
  const { onChange, value } = props;
  const { t } = useLocalization();
  return (
    <div className="flex flex-col items-start gap-1.5 w-full max-w-md">
      <p className="text-[#2D2D2D] text-xs font-normal">
        {t("certificate_page_search")}
      </p>
      <input
        required={true}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={
          "w-full block text-[#1e1e1e] rounded-[15px] font-normal text-[16px] h-10 transition-all duration-500 p-4 outline-none transition-none border border-[#E4E4E7] focus:border-[#2E2E2E] focus:border-2"
        }
      />
    </div>
  );
};

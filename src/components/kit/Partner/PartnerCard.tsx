import React from "react";
import Image from "next/image";
import { useLocalization } from "@/hooks/useLocalization";

interface IPartnerCard {
  image: string;
  title: string;
  text: string;
}

export const PartnerCard = ({ text, title, image }: IPartnerCard) => {
  const { t } = useLocalization();
  return (
    <div
      className={
        "bg-[white] flex items-center relative rounded-[20px] overflow-hidden shadow-lg border border-[#99B67C] p-[40px] max-tablet:flex-col max-tablet:p-4 max-tablet:gap-2"
      }
    >
      <Image
        src={image}
        alt={title}
        className={
          "w-[30%] object-contain aspect-video flex-1 max-tablet:w-full"
        }
        width={264}
        height={234}
      />
      <div className={"px-[40px] flex-[2] max-tablet:px-4"}>
        <h4
          className={
            "text-[23px] font-semibold text-[#2D2D2D] max-tablet:text-center"
          }
        >
          {t(title)}
        </h4>
        <p className={"text-[14px] max-tablet:text-center"}>{t(text)}</p>
      </div>
    </div>
  );
};

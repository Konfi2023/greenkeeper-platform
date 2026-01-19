import React, { useContext } from "react";
import { LanguageContext } from "@/providers/LanguageProvider";
import Image from "next/image";

interface ITokenCard {
  image: string;
  title: string;
  desc: string;
}

export const TokenCard2 = (props: ITokenCard) => {
  const { t } = useContext(LanguageContext);
  return (
    <div
      className={
        "flex flex-row hover:shadow-md items-center justify-start gap-5 border border-[#99B67C] py-[10px] px-[20px] rounded-[20px] bg-[#FCF8F5] max-tablet:flex-col max-tablet:items-center"
      }
    >
      <Image
        src={props.image}
        alt={props.title}
        width={"0"}
        height={"0"}
        className={"w-[50px] h-auto aspect-square max-tablet:w-[32px]"}
      />
      <div>
        <h2
          className={
            "font-bold text-[21px] text-[#2D2D2D] max-tablet:text-center max-tablet:text-lg"
          }
        >
          {t(props.title)}
        </h2>
        <p
          className={
            "text-[12px] whitespace-pre-line max-tablet:text-center max-tablet:text-xs"
          }
        >
          {t(props.desc)}
        </p>
      </div>
    </div>
  );
};

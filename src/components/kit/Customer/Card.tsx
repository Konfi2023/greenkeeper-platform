import React, { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocalization } from "@/hooks/useLocalization";

interface ICustomerCard {
  id: number;
  title: string;
  image: string;
  content: string | ReactNode;
  writer?: string;
  link?: string;
}

export const CustomerCard = ({
  content,
  writer,
  title,
  image,
  link,
}: ICustomerCard) => {
  const { t } = useLocalization();
  return (
    <div
      className={
        "w-100 bg-white h-fit rounded-[20px] overflow-hidden shadow-[3px_4px_14px_0px_#10101030]"
      }
    >
      <div className={"flex flex-row h-full max-tablet:flex-col"}>
        <Image
          src={image}
          alt={title}
          width={380}
          height={268}
          className={
            "w-[377px] aspect-[16/9] h-[268px] max-tablet:w-full max-tablet:min-h-[248px] object-cover"
          }
          quality={100}
        />
        <div
          className={
            "w-100 h-full flex flex-col items-start justify-center p-4 gap-2 my-auto"
          }
        >
          <h4
            className={
              "text-[23px] font-bold text-[#2D2D2D] max-tablet:text-[16px]"
            }
          >
            {t(title)}
          </h4>
          <p className={"text-[14px] max-tablet:text-[12px]"}>
            {t(content as string)}
            {link && (
              <>
                <br />
                <br />
                <Link
                  target={"_blank"}
                  href={link}
                  className={"block text-blue-500"}
                >
                  {link}
                </Link>
              </>
            )}{" "}
          </p>
          <p>{writer}</p>
        </div>
      </div>
    </div>
  );
};

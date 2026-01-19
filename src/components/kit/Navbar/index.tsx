import React, { useContext } from "react";
import { Circle } from "@/components/kit/Circle";
import { LanguageContext } from "@/providers/LanguageProvider";
import Link from "next/link";

interface INavbar {
  title: string;
  target: string;
}

export const Navbar = ({ items }: { items: INavbar[] }) => {
  const { t } = useContext(LanguageContext);

  return (
    <div className="flex items-center justify-center max-tablet:hidden">
      {items.map((item, index) => {
        return (
          <div key={index} className={"flex items-center justify-center"}>
            <Link
              className={
                "hover:bg-[#ffffff30] py-2 px-4 rounded-full hover:-translate-y-2 cursor-pointer first-letter:uppercase"
              }
              href={item.target}
              key={index}
            >
              {t(item.title)}
            </Link>
            {index === items.length - 1 ? null : <Circle size={10} />}
          </div>
        );
      })}
    </div>
  );
};

import React, { CSSProperties, ReactNode } from "react";
import { Manrope } from "next/font/google";

interface ITitle {
  children: ReactNode;
  color: string;
  weight: "font-bold" | "font-extrabold";
  className?: string;
  style?: CSSProperties;
}

const manrope = Manrope({ subsets: ["latin"] });

export const Title = ({
  children,
  color,
  weight,
  className,
  style,
}: ITitle) => {
  return (
    <h1
      className={`text-4xl leading-10 text-[${color}] ${manrope.className} ${weight} ${className} max-tablet:text-2xl`}
      style={style}
    >
      {children}
    </h1>
  );
};

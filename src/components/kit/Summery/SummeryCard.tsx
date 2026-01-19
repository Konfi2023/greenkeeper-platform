import React from "react";
import { Title } from "@/components/kit/Title/Title";

interface ISummeryCard {
  title: string;
  amount: number;
}

export const SummeryCard = (props: ISummeryCard) => {
  return (
    <div
      className={
        "flex items-center justify-center gap-[20px] max-tablet:w-full max-tablet:justify-start"
      }
    >
      <div
        className={
          "w-[4px] h-100 min-h-[70px] bg-[#616B31] max-tablet:min-h-[48px]"
        }
      />
      <div>
        <Title
          color={"white"}
          weight={"font-extrabold"}
          className={"max-tablet:text-lg"}
        >
          {props.amount.toString()}K+
        </Title>
        <p className={"text-[white] max-tablet:text-xs"}>{props.title}</p>
      </div>
    </div>
  );
};

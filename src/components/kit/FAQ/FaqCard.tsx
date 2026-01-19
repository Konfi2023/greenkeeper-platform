import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useLocalization } from "@/hooks/useLocalization";

interface ICard {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: (item: any) => void;
}

export const FaqCard = (props: ICard) => {
  const { t } = useLocalization();
  const answerRef = useRef<HTMLDivElement>(null);
  const [elemHeightAmount, setElemHeightAmount] = useState(0);

  useEffect(() => {
    if (answerRef.current) {
      setElemHeightAmount(answerRef.current?.getBoundingClientRect().height);
    }
  }, []);

  const elemHeight = useMemo(() => {
    if (elemHeightAmount) {
      if (props.isOpen) {
        return elemHeightAmount;
      }
      return 0;
    }
  }, [props.isOpen, elemHeightAmount]);

  return (
    <div
      className={
        "p-[32px] shadow-xl rounded-[10px] cursor-pointer max-tablet:p-4 bg-white"
      }
      onClick={() =>
        props.onClick({
          question: props.question,
          answer: props.answer,
        })
      }
    >
      <div
        className={
          "flex items-center justify-between mb-[26px] max-tablet:mb-[12px]"
        }
      >
        <p className={"text-[18px] font-semibold max-tablet:text-sm"}>
          {t(props.question)}
        </p>
        <Image
          src={`/assets/icon/${props.isOpen ? "negative" : "arrow-down"}.svg`}
          alt={"collapse"}
          width={24}
          height={24}
          className={"max-tablet:w-[12px] max-tablet:h-[12px]"}
        />
      </div>
      <div
        ref={answerRef}
        style={{
          height: elemHeight,
          overflow: props.isOpen ? "auto" : "hidden",
        }}
      >
        <p className={"font-normal max-tablet:text-xs"}>{t(props.answer)}</p>
      </div>
    </div>
  );
};

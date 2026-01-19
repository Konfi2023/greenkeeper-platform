import Image from "next/image";
import { FC } from "react";

interface TileProps {
  number: number;
  label: string;
  color: string;
}

export const Tile: FC<TileProps> = (props) => {
  const { color, number, label } = props;
  return (
    <div
      className={`w-[140px] aspect-square bg-[${color}] rounded-[8px] max-tablet:w-[135px]`}
      style={{ backgroundColor: color }}
    >
      <div className={"h-full flex flex-col justify-between p-2"}>
        <div className={"flex justify-between"}>
          <p className={"text-[24px] font-semibold text-[#fff]/80"}>{number}</p>

          <Image
            src={`/assets/icon/tiles-icons/${number}.svg`}
            alt={""}
            width={36}
            height={36}
          />
        </div>

        <div className={"flex-1 h-auto"} />

        <p className={"text-[14px] text-right text-white font-semibold"}>
          {label}
        </p>
      </div>
    </div>
  );
};

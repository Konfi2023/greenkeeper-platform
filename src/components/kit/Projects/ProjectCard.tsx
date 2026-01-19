import React from "react";
import { numberTrimmer } from "@/hooks/numberTrimmer";
import Image from "next/image";
import { IProduct } from "@/types/products.types";
import { getMedia } from "@/redux/api-slices/api";
import Link from "next/link";

interface IProjectCard {
  prodcut: IProduct;
}

export const ProjectCard = (props: IProjectCard) => {
  const { prodcut } = props;
  return (
    <Link href={prodcut?.link} target={"_blank"}>
      <div
        className={
          "shadow-lg rounded overflow-hidden max-tablet:flex max-tablet:h-32 m-1"
          // "shadow-[4.55px_6.06px_21.22px_0px_#10101030] rounded overflow-hidden max-tablet:flex max-tablet:h-32 m-1"
        }
      >
        <div className="w-full flex flex-col gap-2 max-tablet:flex-row">
          <div className="w-full max-tablet:max-w-32 overflow-hidden">
            <Image
              src={getMedia(prodcut?.image?.hash!)}
              alt={prodcut?.name}
              className={
                "w-full h-96 object-cover rounded-b-none max-tablet:h-full max-tablet:rounded max-tablet:rounded-e-none"
              }
              width={370}
              height={278}
            />
          </div>

          <div className="w-full p-4 flex flex-col gap-7 max-tablet:gap-4 max-tablet:flex-1 max-tablet:my-auto">
            <h3 className="text- font-extrabold text-black max-tablet:text-md">
              {prodcut?.name}
            </h3>
            <p
              className={
                "text-primary text-2xl font-bold px-4 max-tablet:text-xs max-tablet:px-0"
              }
            >
              {numberTrimmer(prodcut?.area)} m<sup>2</sup>
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

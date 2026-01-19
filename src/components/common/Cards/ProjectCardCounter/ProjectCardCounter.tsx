import { FC, useContext, useState } from "react";
import Image from "next/image";
import { useLocalization } from "@/hooks/useLocalization";
import { getMedia } from "@/redux/api-slices/api";
import { Counter } from "@/components/common/Counter";
import { UtilizeContext } from "@/providers/UtilizeContext";
import { ChargeContext } from "@/providers/ChargeContext";
import { ChevronDown, Download, Info, Link2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { IProduct } from "@/types/products.types";

interface ProjectCardCounterProps {
  product: IProduct;
  type: "burn" | "charge";
  hideActions?: boolean;
  co2?: number;
  co2Compensation?: number;
  availableGft?: number;
}

export const ProjectCardCounter: FC<ProjectCardCounterProps> = (props) => {
  const { product, hideActions } = props;
  const {
    link,
    area,
    _id,
    availableGft,
    gftAvailable,
    image,
    totalGft,
    name,
    location,
    ForstvertragPDF,
    MarketingmaterialienPDF,
    jahresberichtPDF,
    projektBeschreibungPDF,
    reservedCount,
    status,
  } = product;

  const { t } = useLocalization();
  const [collapsed, setCollapsed] = useState(false);
  const { basket, setBasket } = useContext(ChargeContext);

  const isSoldOut = status === 5;
  const findBasket = basket.find(({ product }) => product?._id === _id);
  const availableGftsWithoutReservedCount = Math.abs(totalGft - reservedCount);

  function handleToggleCollapsed() {
    setCollapsed(!collapsed);
  }

  return (
    <div className="bg-bg p-4 w-full rounded flex flex-col gap-4 max-tablet:p-2">
      <div className="w-full flex flex-row items-stretch gap-2 max-tablet:flex-col">
        <div className="flex flex-row items-stretch max-w-[360px] w-full gap-2">
          <div className={"relative w-fit rounded overflow-hidden"}>
            <Image
              src={getMedia(image?.hash!)}
              alt={name}
              width={134}
              height={104}
              className={cn("min-w-32 w-32 h-24 rounded -z-0", {
                grayscale: isSoldOut,
              })}
            />
            <div
              className={cn(
                "absolute w-full h-full inset-0 m-auto bg-black z-10 invisible flex items-center justify-center",
                { "visible bg-[#00000050]": isSoldOut }
              )}
            >
              <div className={"w-full py-1 bg-[#00000080] text-center"}>
                <p className={"text-[#EC6860] text-md font-extrabold"}>
                  Sold Out
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between max-w-48 max-h-24 w-full">
            <h3 className="text-md font-semibold text-black line-clamp-1">
              {name || "-"}
            </h3>
            <p className="text-sm font-semibold line-clamp-1">
              {location || "-"}
            </p>
            <p className="text-xs font-semibold text-primary line-clamp-1">
              {area || "-"} m<sup>2</sup>
            </p>
            <div
              className="text-xs font-bold text-blue-500 cursor-pointer flex flex-row items-center gap-1 w-fit"
              onClick={handleToggleCollapsed}
            >
              {t("view_details")}
              <ChevronDown
                className={cn("size-4", { "rotate-180": collapsed })}
              />
            </div>
          </div>
        </div>
        <div className="flex-1 flex flex-row items-stretch  max-tablet:flex-col max-tablet:gap-2">
          <div className="flex-1 flex flex-col gap-2 text-center justify-start max-tablet:flex-row max-tablet:justify-between">
            <p className="text-xs font-normal text-center whitespace-pre max-tablet:whitespace-normal">
              {t("charge_available_remained")}
            </p>
            <p className="text-primary text-md">{`${gftAvailable} / ${totalGft} GFT`}</p>
          </div>
          <div className="flex-1 flex flex-col gap-2 text-center justify-start max-tablet:flex-row max-tablet:justify-between">
            <p className="text-xs font-normal text-center whitespace-pre max-tablet:whitespace-normal">
              {t("charge_available_tokens")}
            </p>
            <p className="text-primary text-md">{`${availableGft ?? 0} GFT`}</p>
          </div>
        </div>
        {!hideActions && (
          <div
            className={cn(
              "w-fit flex flex-col items-center justify-center gap-4 max-tablet:w-full",
              {
                "pointer-events-none grayscale": isSoldOut,
              }
            )}
          >
            <Counter
              counter={findBasket?.gft! || 0}
              onIncrease={() => {
                if (isSoldOut) return;
                if (findBasket) {
                  if (gftAvailable! >= findBasket?.gft! + 1) {
                    setBasket((b) => {
                      const findBasketIndex = b.findIndex(
                        ({ product }) => product._id === _id
                      );
                      return [
                        ...b.slice(0, findBasketIndex),
                        { product, gft: b[findBasketIndex].gft + 1 },
                        ...b.slice(findBasketIndex + 1),
                      ];
                    });
                  }
                } else {
                  setBasket((b) => [...b, { gft: 1, product }]);
                }
              }}
              onDecrease={() => {
                if (isSoldOut) return;
                if (findBasket?.gft! > 0) {
                  if (findBasket) {
                    setBasket((b) => {
                      const findBasketIndex = b.findIndex(
                        ({ product }) => product._id === _id
                      );
                      return [
                        ...b.slice(0, findBasketIndex),
                        { product, gft: b[findBasketIndex].gft - 1 },
                        ...b.slice(findBasketIndex + 1),
                      ];
                    });
                  }
                }
              }}
              onChange={(e) => {
                if (isSoldOut) return;
                const value = e.target.valueAsNumber;
                if (value) {
                  if (findBasket) {
                    if (gftAvailable! >= value) {
                      setBasket((b) => {
                        const findBasketIndex = b.findIndex(
                          ({ product }) =>
                            product?._id === findBasket!?.product._id
                        );
                        return [
                          ...b.slice(0, findBasketIndex),
                          { ...findBasket, gft: value },
                          ...b.slice(findBasketIndex + 1),
                        ];
                      });
                    }
                  } else {
                    setBasket((b) => [...b, { product, gft: value }]);
                  }
                } else {
                  setBasket((b: any[]) => {
                    const findBasketIndex = b.findIndex(
                      ({ product }) => product?._id === findBasket!?.product._id
                    );
                    return [
                      ...b.slice(0, findBasketIndex),
                      { ...findBasket, gft: 0 },
                      ...b.slice(findBasketIndex + 1),
                    ];
                  });
                }
              }}
              disabled={gftAvailable! === 0}
              // disabled={!(gftAvailable! >= findBasket?.gft! + 1)}
            />
          </div>
        )}
      </div>

      {collapsed && (
        <div className="bg-white p-2 flex flex-col items-start gap-2 rounded">
          <div className="flex flex-row items-center gap-2">
            <div className="size-7 flex items-center justify-center bg-blue-100 rounded-full">
              <Link2 className="text-blue-500 size-5" />
            </div>
            <Link
              href={link}
              target="_blank"
              className="text-blue-500 text-xs font-bold underline"
            >
              {t("charge_view_more")}
            </Link>
          </div>
          <div className="w-full grid grid-cols-2 gap-2 max-tablet:grid-cols-1">
            {ForstvertragPDF?.hash && (
              <PdfDownloadItem
                name={t("project_pdf_project_forestry")}
                hash={ForstvertragPDF?.hash}
              />
            )}
            {projektBeschreibungPDF?.hash && (
              <PdfDownloadItem
                name={t("project_pdf_project_description")}
                hash={projektBeschreibungPDF?.hash}
              />
            )}
            {jahresberichtPDF?.hash && (
              <PdfDownloadItem
                name={t("project_pdf_project_annual")}
                hash={jahresberichtPDF?.hash}
              />
            )}
            {MarketingmaterialienPDF?.hash && (
              <PdfDownloadItem
                name={t("project_pdf_project_marketing")}
                hash={MarketingmaterialienPDF?.hash}
              />
            )}
          </div>
        </div>
      )}

      {/* {reservedCount > 0 && (
        <div className="w-full flex flex-row items-center gap-2 bg-blue-50 rounded-md p-1">
          <Info className="size-5 text-blue-600" />
          <p className="text-xs font-bold text-[#777E90]">
            {t("products_token_info")
              .replace("--totalGft--", `${totalGft}`)
              .replace(
                "--gftAvailable--",
                `${availableGftsWithoutReservedCount}`
              )}
          </p>
        </div>
      )} */}
    </div>
  );
};

export const _ProjectCardCounter: FC<ProjectCardCounterProps> = (props) => {
  const { product, hideActions } = props;
  const {
    link,
    area,
    _id,
    image,
    availableGft,
    totalGft,
    name,
    location,
    gftAvailable,
    ForstvertragPDF,
    MarketingmaterialienPDF,
    jahresberichtPDF,
    projektBeschreibungPDF,
    reservedCount,
    status,
  } = product;

  const { t } = useLocalization();
  const [collapsed, setCollapsed] = useState(false);
  const { basket, setBasket } = useContext(UtilizeContext);

  const isSoldOut = status === 5;
  const findBasket = basket?.find(({ product }) => product?._id === _id);
  // const availableGftsWithoutReservedCount = Math.abs(totalGft - reservedCount);

  function handleToggleCollapsed() {
    setCollapsed(!collapsed);
  }

  return (
    <div className="bg-bg p-4 w-full rounded flex flex-col gap-4 max-tablet:p-2">
      <div className="w-full flex flex-row items-stretch gap-2 max-tablet:flex-col">
        <div className="flex flex-row items-stretch max-w-[360px] w-full gap-2">
          <div className={"relative w-fit rounded overflow-hidden"}>
            <Image
              src={getMedia(image?.hash!)}
              alt={name}
              width={134}
              height={104}
              className={cn("min-w-32 w-32 h-24 rounded -z-0", {
                grayscale: isSoldOut,
              })}
            />
            <div
              className={cn(
                "absolute w-full h-full inset-0 m-auto bg-black z-10 invisible flex items-center justify-center",
                { "visible bg-[#00000050]": isSoldOut }
              )}
            >
              <div className={"w-full py-1 bg-[#00000080] text-center"}>
                <p className={"text-[#EC6860] text-md font-extrabold"}>
                  Sold Out
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between max-w-48 max-h-24 w-full">
            <h3 className="text-md font-semibold text-black line-clamp-1">
              {name || "-"}
            </h3>
            <p className="text-sm font-semibold line-clamp-1">
              {location || "-"}
            </p>
            <p className="text-xs font-semibold text-primary line-clamp-1">
              {area || "-"} m<sup>2</sup>
            </p>
            <div
              className="text-xs font-bold text-blue-500 cursor-pointer flex flex-row items-center gap-1 w-fit"
              onClick={handleToggleCollapsed}
            >
              {t("view_details")}
              <ChevronDown
                className={cn("size-4", { "rotate-180": collapsed })}
              />
            </div>
          </div>
        </div>
        <div className="flex-1 flex flex-row items-stretch  max-tablet:flex-col max-tablet:gap-2">
          <div className="flex-1 flex flex-col gap-2 text-center justify-start max-tablet:flex-row max-tablet:justify-between">
            <p className="text-xs font-normal text-center whitespace-pre max-tablet:whitespace-normal">
              {t("charge_available_remained")}
            </p>
            <p className="text-primary text-md">{`${gftAvailable} / ${totalGft} GFT`}</p>
          </div>
          <div className="flex-1 flex flex-col gap-2 text-center justify-start max-tablet:flex-row max-tablet:justify-between">
            <p className="text-xs font-normal text-center whitespace-pre max-tablet:whitespace-normal">
              {t("charge_available_tokens")}
            </p>
            <p className="text-primary text-md">{`${availableGft ?? 0} GFT`}</p>
          </div>
        </div>
        {!hideActions && (
          <div
            className={cn(
              "w-fit flex flex-col items-center justify-center gap-4 max-tablet:w-full",
              {
                "pointer-events-none grayscale": isSoldOut,
              }
            )}
          >
            <Counter
              key={_id}
              counter={(findBasket?.gft as number) || 0}
              onIncrease={() => {
                // if (isSoldOut) return;
                // console.log('availableGft', availableGft, 'gftAvailable', gftAvailable, 'basket', findBasket?.gft);
                if (findBasket) {
                  //if (availableGft! === 0 || gftAvailable! === 0) return;
                  if (availableGft! === 0 ) return;
                  // if (availableGft! >= findBasket?.gft! + 1) {
                  //   if (gftAvailable >= findBasket?.gft! + 1) {
                  //     setBasket((b) => {
                  //       const findBasketIndex = b.findIndex(
                  //         ({ product }) => product?._id === _id
                  //       );
                  //       return [
                  //         ...b.slice(0, findBasketIndex),
                  //         { product, gft: b[findBasketIndex]?.gft + 1 },
                  //         ...b.slice(findBasketIndex + 1),
                  //       ];
                  //     });
                  //   }
                  // }
                if (availableGft! > findBasket?.gft!) {
                  setBasket((b) => {
                    const findBasketIndex = b.findIndex(
                      ({ product }) => product._id === _id
                    );
                    return [
                      ...b.slice(0, findBasketIndex),
                      { product, gft: b[findBasketIndex].gft + 1 },
                      ...b.slice(findBasketIndex + 1),
                    ];
                  });
                }
                } else {
                  setBasket((b) => [...b, { gft: 1, product }]);
                }
              }}
              onDecrease={() => {
                // if (isSoldOut) return;
                if (findBasket) {
                  if (findBasket?.gft! > 0) {
                    setBasket((b) => {
                      const findBasketIndex = b?.findIndex(
                        ({ product }) => product?._id === _id
                      );

                      return [
                        ...b.slice(0, findBasketIndex),
                        { gft: b[findBasketIndex]?.gft! - 1, product },
                        ...b.slice(findBasketIndex + 1),
                      ];
                    });
                  }
                }
              }}
              onChange={(e) => {
                // if (isSoldOut) return;
                const value = e.target.valueAsNumber;
                if (value) {
                  if (findBasket) {
                    if (gftAvailable! >= value) {
                      if (availableGft! >= value) {
                        setBasket((b) => {
                          const findBasketIndex = b.findIndex(
                            ({ product }) =>
                              product?._id === findBasket!?.product?._id
                          );
                          return [
                            ...b.slice(0, findBasketIndex),
                            { ...findBasket, gft: value },
                            ...b.slice(findBasketIndex + 1),
                          ];
                        });
                      }
                    }
                  } else {
                    setBasket((b) => [...b, { product, gft: value }]);
                  }
                } else {
                  setBasket((b: any[]) => {
                    const findBasketIndex = b.findIndex(
                      ({ product }) => product?._id === findBasket!?.product._id
                    );
                    return [
                      ...b.slice(0, findBasketIndex),
                      { ...findBasket, gft: 0 },
                      ...b.slice(findBasketIndex + 1),
                    ];
                  });
                }

                // if (value) {
                //   if (availableGft! >= value) {
                //     onChangeGft(value, findBasket!);
                //   }
                // } else {
                //   onChangeGft(0, findBasket!);
                // }
              }}
              disabled={availableGft === 0 || !availableGft}
              // disabled={
              //   !(co2! - co2Compensation! >= basketGFTsSUM + 1) ||
              //   !(availableGft! >= findBasket?.gft!)
              // }
              // inputDisabled={true}
            />
          </div>
        )}
      </div>

      {collapsed && (
        <div className="bg-white p-2 flex flex-col items-start gap-2 rounded">
          <div className="flex flex-row items-center gap-2">
            <div className="size-7 flex items-center justify-center bg-blue-100 rounded-full">
              <Link2 className="text-blue-500 size-5" />
            </div>
            <Link
              href={link}
              target="_blank"
              className="text-blue-500 text-xs font-bold underline"
            >
              {t("charge_view_more")}
            </Link>
          </div>
          <div className="w-full grid grid-cols-2 gap-2 max-tablet:grid-cols-1">
            {ForstvertragPDF?.hash && (
              <PdfDownloadItem
                name={t("project_pdf_project_forestry")}
                hash={ForstvertragPDF?.hash}
              />
            )}
            {projektBeschreibungPDF?.hash && (
              <PdfDownloadItem
                name={t("project_pdf_project_description")}
                hash={projektBeschreibungPDF?.hash}
              />
            )}
            {jahresberichtPDF?.hash && (
              <PdfDownloadItem
                name={t("project_pdf_project_annual")}
                hash={jahresberichtPDF?.hash}
              />
            )}
            {MarketingmaterialienPDF?.hash && (
              <PdfDownloadItem
                name={t("project_pdf_project_marketing")}
                hash={MarketingmaterialienPDF?.hash}
              />
            )}
          </div>
        </div>
      )}

      {/* {reservedCount > 0 && (
        <div className="w-full flex flex-row items-center gap-2 bg-blue-50 rounded-md p-1">
          <Info className="size-5 text-blue-600" />
          <p className="text-xs font-bold text-[#777E90]">
            {t("products_token_info")
              .replace("--totalGft--", `${totalGft}`)
              .replace(
                "--gftAvailable--",
                `${availableGftsWithoutReservedCount}`
              )}
          </p>
        </div>
      )} */}
    </div>
  );
};

interface IPdfDownloadItemProps {
  name: string;
  hash: string;
}
const PdfDownloadItem: FC<IPdfDownloadItemProps> = (props) => {
  const { name, hash } = props;

  return (
    <Link
      href={getMedia(hash, false)}
      download={hash}
      target="_blank"
      className="group flex-1 flex flex-row items-center gap-2 bg-primary-lightest hover:bg-primary-light rounded cursor-pointer p-2"
    >
      <div className="size-7 rounded-full bg-white flex flex-row items-center justify-center">
        <Download className="size-5 text-primary-dark" />
      </div>
      <p className="text-xs font-semibold text-primary-dark group-hover:text-white">
        {name}
      </p>
    </Link>
  );
};

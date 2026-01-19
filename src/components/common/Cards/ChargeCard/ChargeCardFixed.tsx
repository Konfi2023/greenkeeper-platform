import { LoadingButton } from "@/components/kit/LoadingButton";
import { Button } from "@/components/ui/button";
import { useLocalization } from "@/hooks/useLocalization";
import { ChargeContext } from "@/providers/ChargeContext";
import clsx from "clsx";
import { CornerLeftUp, ShoppingCart, Trash2 } from "lucide-react";
import { FC, useContext, useState } from "react";

interface IChargeCardFixedProps {
  onSubmit: () => void;
  loading: boolean;
  gftPrice: number;
  isUserGerman: boolean;
}

export const ChargeCardFixed: FC<IChargeCardFixedProps> = (props) => {
  const { onSubmit, loading, gftPrice, isUserGerman } = props;
  const { basket, setBasket } = useContext(ChargeContext);
  const { t } = useLocalization();
  const [showBasket, setShowBasket] = useState(false);

  function handleOnToggleBasket() {
    setShowBasket(!showBasket);
  }
  function handleDeleteProduct(productID: string) {
    setBasket((b) => {
      const findBasketIndex = b.findIndex((p) => p.product?._id === productID);

      return [...b.slice(0, findBasketIndex), ...b.slice(findBasketIndex + 1)];
    });
  }
  function getTax(price: number) {
    let taxPrice = 0;
    let taxRoundPrice = 0;
    taxPrice = price * 0.19;
    taxRoundPrice = Math.round(taxPrice * 100) / 100;

    return taxRoundPrice;
  }
  function getTotalPrice(price: number) {
    if (isUserGerman) {
      const taxPrice = getTax(totalNetPrice);
      const paidAmount = price + taxPrice;
      return paidAmount;
    }
    return price;
  }

  const totalGftCount =
    basket?.length > 0
      ? basket?.map(({ gft }) => gft)?.reduce((a, b) => a + b)
      : 0;
  const totalNetPrice =
    basket?.length > 0
      ? basket?.map(({ gft }) => gft)?.reduce((a, b) => a + b) * gftPrice
      : 0;
  const baskeItemsCount = basket?.length;
  const taxPrice = getTax(totalNetPrice);
  const totalPrice = getTotalPrice(totalNetPrice);

  return (
    <div className="fixed w-full left-0 mx-auto bottom-0 bg-white z-50 hidden max-tablet:block p-4 shadow-[0px_-3px_25px_0px_#00000012]">
      <div className="flex flex-col gap-2">
        <div
          className={clsx(
            "w-full flex flex-row items-center justify-between relative"
          )}
        >
          <Button
            size={"sm"}
            variant={"ghost"}
            onClick={handleOnToggleBasket}
            className="text-xs flex flex-row items-center gap-1 z-10"
          >
            <CornerLeftUp
              className={clsx("size-3", { "rotate-180": showBasket })}
            />
            {t(showBasket ? "close" : "shopping_cart")}

            <div className="px-2 py-1 text-white rounded bg-red-500">
              {baskeItemsCount}
            </div>
          </Button>
          {showBasket && (
            <>
              <p className="text-sm font-bold text-dark absolute inset mx-auto w-full text-center z-0">
                {t("shopping_cart")}
              </p>
              <div></div>
            </>
          )}
        </div>
        <div
          className={clsx(
            "w-full bg-primary-lightest rounded-lg",
            showBasket ? "h-fit p-2" : "h-0 overflow-hidden p-0"
          )}
        >
          <div className={"flex flex-col gap-2 w-full"}>
            {basket
              .filter(({ gft }) => gft !== 0)
              .map(({ gft, product }) => (
                <div
                  key={product?._id}
                  className="w-full flex flex-col items-start justify-between"
                >
                  <div className="w-full flex flex-row items-center justify-between gap-2 flex-1">
                    <p className="text-xs font-semibold text-dark">
                      {product?.name}
                    </p>
                    <Button
                      size={"icon"}
                      variant={"standard"}
                      onClick={() => handleDeleteProduct(product?._id)}
                    >
                      <Trash2 className="text-red-500 size-4" />
                    </Button>
                  </div>
                  <div className="w-full flex flex-row items-center justify-between">
                    <p className="text-sm font-bold text-primary">
                      {`${gft} GFT`}
                    </p>

                    <p className={"text-sm font-semibold text-primary"}>{`${
                      gft * gftPrice
                    } €`}</p>
                  </div>
                </div>
              ))}
            <div></div>
            {totalGftCount > 0 && (
              <div className="w-full h-[1px] bg-primary my-2"></div>
            )}

            <div className="flex items-center gap-4 w-full flex-row justify-between">
              <p className={"text-xs text-dark font-normal"}>
                {t("total_gft")}
              </p>

              <h4
                className={"text-sm font-bold text-primary"}
              >{`${totalGftCount} GFT`}</h4>
            </div>

            {isUserGerman && (
              <div className="flex items-center gap-4 w-full flex-row justify-between">
                <p className={"text-xs text-dark font-normal"}>
                  {t("total_net")}
                </p>

                <h4
                  className={"text-sm font-bold text-primary"}
                >{`${totalNetPrice} €`}</h4>
              </div>
            )}

            {isUserGerman && (
              <div className="flex items-center gap-4 w-full flex-row justify-between">
                <p className={"text-xs text-dark font-normal"}>
                  {t("19_percent_VAT")}
                </p>

                <h4
                  className={"text-sm font-bold text-primary"}
                >{`${taxPrice} €`}</h4>
              </div>
            )}

            <div className="flex items-center flex-col gap-2 w-full max-tablet:flex-row max-tablet:justify-between">
              <p className={"text-xs text-dark font-normal"}>
                {t("charge_card_total")}
              </p>

              <h4
                className={"text-sm font-bold text-primary"}
              >{`${totalPrice} €`}</h4>
            </div>
            {/* <div className="w-full flex flex-row items-start justify-between">
              <p className="text-xs font-normal text-dark">
                {t("charge_card_total")} (GFT)
              </p>
              <p className="text-sm font-bold text-primary">{`${totalGft} GFT`}</p>
            </div>
            <div className="w-full flex flex-row items-start justify-between">
              <p className="text-xs font-normal text-dark">
                {`${t("total_price")} ${
                  isUserGerman ? `(${t("tax_19_percent")})` : ""
                }`}
              </p>
              <p className="text-sm font-bold text-primary">{`${totalGftPrice} €`}</p>
            </div> */}
          </div>
        </div>
        <div className="flex flex-row items-center gap-2 w-full">
          <div className="flex-1 flex flex-row gap-2">
            <div className="flex flex-col items-start justify-between w-full bg-bg px-2 py-1 rounded-lg">
              <p className={"text-xs text-dark font-normal"}>
                {t("charge_card_total")}
                <span className={"text-[8px] font-normal mx-1"}>(GFT)</span>
              </p>

              <p
                className={
                  "text-2xl font-bold text-primary max-tablet:text-lg line-clamp-1"
                }
              >{`${totalGftCount} GFT`}</p>
            </div>
            <div className="flex flex-col items-start justify-between w-full bg-bg px-2 py-1 rounded-lg">
              <p className={"text-xs text-dark font-normal"}>
                {t("transactions_card_price")}
                {isUserGerman && (
                  <span className={"text-[8px] font-normal mx-1"}>
                    ({t("tax_19_percent")})
                  </span>
                )}
              </p>

              <p
                className={
                  "text-2xl font-bold text-primary max-tablet:text-lg line-clamp-1"
                }
              >{`${totalPrice} €`}</p>
            </div>
          </div>
          <div className="flex-2">
            <LoadingButton
              onClick={onSubmit}
              className={clsx(
                "rounded py-2 px-4 flex flex-row items-center gap-1",
                basket.length === 0 || loading
                  ? "bg-gray-400 text-gray-600 pointer-events-none"
                  : "bg-primary text-light"
              )}
              disabled={basket.length === 0}
              loading={loading}
            >
              <ShoppingCart className="size-5" />
              {t("transactions_card_charge")}
            </LoadingButton>
          </div>
        </div>
      </div>
    </div>
  );
};

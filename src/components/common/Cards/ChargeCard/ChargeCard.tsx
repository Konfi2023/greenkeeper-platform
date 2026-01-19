import { FC, useContext } from "react";
import { useLocalization } from "@/hooks/useLocalization";
import { TrashIcon } from "@heroicons/react/16/solid";
import { LoadingButton } from "@/components/kit/LoadingButton";
import { ChargeContext } from "@/providers/ChargeContext";
import clsx from "clsx";

interface IChargeCardProps {
  onSubmit: () => void;
  loading: boolean;
  gftPrice: number;
  className?: string;
  isUserGerman: boolean;
}

export const ChargeCard: FC<IChargeCardProps> = (props) => {
  const { onSubmit, isUserGerman, loading, gftPrice, className } = props;

  const { t } = useLocalization();
  const { basket, setBasket } = useContext(ChargeContext);

  function getTax(price: number) {
    let taxPrice = 0;
    let taxRoundPrice = 0;
    taxPrice = price * 0.19;
    taxRoundPrice = Math.round(taxPrice * 100) / 100;

    return taxRoundPrice;
  }
  function getTotalPrice(price: number) {
    const taxPrice = getTax(totalNetPrice);
    const paidAmount = price + taxPrice;
    return paidAmount;
  }

  const totalGftCount =
    basket?.length > 0
      ? basket?.map(({ gft }) => gft)?.reduce((a, b) => a + b)
      : 0;
  const totalNetPrice =
    basket?.length > 0
      ? basket?.map(({ gft }) => gft)?.reduce((a, b) => a + b) * gftPrice
      : 0;
  const taxPrice = getTax(totalNetPrice);
  const totalPrice = getTotalPrice(totalNetPrice);

  return (
    <div
      className={clsx(
        "w-full rounded py-4 px-4 bg-primary-lightest",
        className
      )}
    >
      <div className={"w-full flex flex-col items-center gap-4"}>
        <h2 className={"text-sm text-dark font-semibold"}>
          {t("charge_card_title")}
        </h2>

        <ul className={"w-full list-disc px-2"}>
          {basket
            .filter(({ gft }) => gft !== 0)
            .map(({ gft, product }) => (
              <li key={""} className={"w-full my-2"}>
                <div
                  className={
                    "w-full flex flex-row items-center justify-between"
                  }
                >
                  <p className={"text-md font-semibold text-dark"}>
                    {product.name}
                  </p>

                  <TrashIcon
                    className={"size-4 text-red-500 cursor-pointer"}
                    onClick={() => {
                      setBasket((b) => {
                        const findBasketIndex = b.findIndex(
                          (p) => p?.product?._id === product._id
                        );

                        return [
                          ...b.slice(0, findBasketIndex),
                          ...b.slice(findBasketIndex + 1),
                        ];
                      });
                    }}
                  />
                </div>
                <div className="flex flex-row items-center justify-between">
                  <p
                    className={"text-sm font-semibold text-primary"}
                  >{`${gft} GFT`}</p>
                  <p className={"text-sm font-semibold text-primary"}>{`${
                    gft * gftPrice
                  } €`}</p>
                </div>
              </li>
            ))}
        </ul>

        {totalGftCount > 0 && (
          <div className="w-full h-[1px] bg-primary my-2"></div>
        )}

        <div className="flex items-center gap-4 w-full flex-row justify-between">
          <p className={"text-xs text-dark font-normal"}>{t("total_gft")}</p>

          <h4
            className={"text-sm font-bold text-primary"}
          >{`${totalGftCount} GFT`}</h4>
        </div>

        {isUserGerman && (
          <div className="flex items-center gap-4 w-full flex-row justify-between">
            <p className={"text-xs text-dark font-normal"}>{t("total_net")}</p>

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
          <p className={"text-xs text-dark font-normal"}>{t("total_price")}</p>

          <h4
            className={"text-2xl font-bold text-primary max-tablet:text-lg"}
          >{`${totalPrice} €`}</h4>
        </div>

        {/* <div className="flex flex-col items-center gap-4 w-full max-tablet:flex-row max-tablet:justify-between">
          <p className={"text-xs text-dark font-normal"}>
            {t("charge_card_total")}
          </p>

          <h4
            className={"text-2xl font-bold text-primary max-tablet:text-lg"}
          >{`${totalGft} GFT`}</h4>
        </div>

        <div className="flex flex-col items-center gap-4 w-full max-tablet:flex-row max-tablet:justify-between">
          <p className={"text-xs text-dark font-normal"}>
            {t("transactions_card_price")}
          </p>

          <h4
            className={"text-2xl font-bold text-primary max-tablet:text-lg"}
          >{`${isUserGerman ? totalPriceWithTax : totalGftPrice} €`}</h4>
        </div>

        {isUserGerman && (
          <div className="flex flex-col items-center gap-4 w-full max-tablet:flex-row max-tablet:justify-between">
            <p className={"text-xs text-dark font-normal"}>
              ({t("tax_19_percent")})
            </p>
          </div>
        )} */}

        <LoadingButton
          onClick={onSubmit}
          loading={loading}
          disabled={!basket.filter(({ gft }) => gft).length}
        >
          {t("charge_card_continue_buy")}
        </LoadingButton>
      </div>
    </div>
  );
};

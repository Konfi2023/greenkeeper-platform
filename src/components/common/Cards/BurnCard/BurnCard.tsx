import { FC, useContext } from "react";
import { useLocalization } from "@/hooks/useLocalization";
import { TrashIcon } from "@heroicons/react/16/solid";
import clsx from "clsx";
import { LoadingButton } from "@/components/kit/LoadingButton";
import { UtilizeContext } from "@/providers/UtilizeContext";
interface IBurnCardProps {
  onSubmit: () => void;
  loading: boolean;
  isMoreThanCo2Available: number;
  gftPrice?: number;
}
export const BurnCard: FC<IBurnCardProps> = (props) => {
  const { onSubmit, loading, gftPrice } = props;
  const { basket, setBasket } = useContext(UtilizeContext);
  const { t } = useLocalization();

  const totalGft =
    basket?.length > 0
      ? basket?.map(({ gft }) => gft).reduce((a, b) => a + b)
      : 0;
  const totalGftPrice = gftPrice! * totalGft || 0;
  const isBasketEmpty = basket.filter(({ gft }) => gft !== 0).length === 0;

  return (
    <>
      <div className={"w-full rounded py-4 px-4 bg-primary-lightest"}>
        <div className={"w-full flex flex-col items-center gap-4"}>
          <h2 className={"text-sm text-dark font-semibold"}>
            {t("compensation_card_title")}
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
                            (p) => p.product?._id === product._id
                          );

                          return [
                            ...b.slice(0, findBasketIndex),
                            ...b.slice(findBasketIndex + 1),
                          ];
                        });
                      }}
                    />
                  </div>
                  <p
                    className={"text-sm font-semibold text-primary"}
                  >{`${gft} GFT`}</p>
                </li>
              ))}
          </ul>

          <div className="flex flex-col items-center max-tablet:flex-row max-tablet:justify-between max-tablet:w-full">
            <p className={"text-xs text-dark font-normal"}>
              {t("charge_card_total")}
            </p>

            <h4
              className={"text-2xl font-bold text-primary max-tablet:text-lg"}
            >{`${totalGft} GFT`}</h4>
          </div>

          <div className="flex flex-col items-center max-tablet:flex-row max-tablet:justify-between max-tablet:w-full">
            <p className={"text-xs text-dark font-normal"}>
              {t("wallet_card_charge_token_spent")}
            </p>

            <h4
              className={"text-2xl font-bold text-primary max-tablet:text-lg"}
            >{`${totalGftPrice} €`}</h4>
          </div>
          <LoadingButton
            onClick={onSubmit}
            className={clsx(
              "rounded py-2 w-full",
              basket.length === 0 || loading
                ? "bg-gray-400 text-gray-600 pointer-events-none"
                : "bg-primary text-light"
            )}
            disabled={basket.length === 0 || isBasketEmpty}
            loading={loading}
          >
            {t("compensation_card_action")}
          </LoadingButton>
        </div>
      </div>
    </>
  );
};

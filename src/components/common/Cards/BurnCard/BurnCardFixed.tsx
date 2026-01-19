import { LoadingButton } from "@/components/kit/LoadingButton";
import { Button } from "@/components/ui/button";
import { useLocalization } from "@/hooks/useLocalization";
import { UtilizeContext } from "@/providers/UtilizeContext";
import clsx from "clsx";
import { CornerLeftUp, Flame, Trash2 } from "lucide-react";
import { FC, useContext, useState } from "react";

interface IBurnCardFixedProps {
  onSubmit: () => void;
  loading: boolean;
  gftPrice: number;
}

export const BurnCardFixed: FC<IBurnCardFixedProps> = (props) => {
  const { onSubmit, loading, gftPrice } = props;
  const { basket, setBasket } = useContext(UtilizeContext);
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

  const totalGft =
    basket?.length > 0
      ? basket?.map(({ gft }) => gft).reduce((a, b) => a + b)
      : 0;
  const totalGftPrice = gftPrice! * totalGft || 0;
  const basketLength = basket?.filter(({ gft }) => gft > 0)?.length ?? 0;

  return (
    <div className="fixed w-full left-0 mx-auto bottom-0 bg-white z-50 hidden max-tablet:block p-4 shadow-[0px_-3px_25px_0px_#00000012]">
      <div className="flex flex-col gap-2">
        <div
          className={clsx(
            "w-full flex flex-row items-center justify-between relative",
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
            {t(showBasket ? "close" : "utilize_token")}

            <div className="px-2 py-1 text-white rounded bg-red-500">
              {basketLength}
            </div>
          </Button>

          {showBasket && (
            <>
              <p className="text-sm font-bold text-dark absolute inset mx-auto w-full text-center z-0">
                {t("utilize_token")}
              </p>
              <div></div>
            </>
          )}
        </div>
        <div
          className={clsx(
            "w-full bg-primary-lightest rounded-lg",
            showBasket ? "h-fit p-2" : "h-0 overflow-hidden p-0",
          )}
        >
          <div className={"flex flex-col gap-2 w-full"}>
            {basket
              .filter(({ gft }) => gft !== 0)
              .map(({ gft, product }) => (
                <div
                  key={product?._id}
                  className="w-full flex flex-row items-start justify-between"
                >
                  <div className="flex flex-col gap-2 flex-1">
                    <p className="text-xs font-semibold text-dark">
                      {product?.name}
                    </p>
                    <p className="text-sm font-bold text-primary">
                      {`${gft} GFT`}
                    </p>
                  </div>
                  <Button
                    size={"icon"}
                    variant={"standard"}
                    onClick={() => handleDeleteProduct(product?._id)}
                  >
                    <Trash2 className="text-red-500 size-4" />
                  </Button>
                </div>
              ))}
            <div></div>
            <div className="w-full flex flex-row items-start justify-between">
              <p className="text-xs font-normal text-dark">
                {t("charge_card_total")}
              </p>
              <p className="text-sm font-bold text-primary">{`${totalGft} GFT`}</p>
            </div>
            <div className="w-full flex flex-row items-start justify-between">
              <p className="text-xs font-normal text-dark">
                {t("wallet_card_charge_token_spent")}
              </p>
              <p className="text-sm font-bold text-primary">{`${totalGftPrice} €`}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-row items-center gap-2 w-full">
          <div className="flex-1 flex flex-row gap-2">
            <div className="flex flex-col items-start justify-between w-full bg-bg px-2 py-1 rounded-lg">
              <p className={"text-xs text-dark font-normal"}>
                {t("charge_card_total")}
              </p>

              <p
                className={
                  "text-2xl font-bold text-primary max-tablet:text-lg line-clamp-1"
                }
              >{`${totalGft} GFT`}</p>
            </div>
            <div className="flex flex-col items-start justify-between w-full bg-bg px-2 py-1 rounded-lg">
              <p className={"text-xs text-dark font-normal"}>
                {t("wallet_card_charge_token_spent")}
              </p>

              <p
                className={
                  "text-2xl font-bold text-primary max-tablet:text-lg line-clamp-1"
                }
              >{`${totalGftPrice} €`}</p>
            </div>
          </div>
          <div className="flex-2">
            <LoadingButton
              onClick={onSubmit}
              className={clsx(
                "rounded py-2 px-4 flex flex-row items-center gap-1",
                basketLength === 0 || loading
                  ? "bg-gray-400 text-gray-600 pointer-events-none"
                  : "bg-primary text-light",
              )}
              disabled={basketLength === 0}
              loading={loading}
            >
              <Flame className="size-5" />
              {t("compensation_card_action_burn")}
            </LoadingButton>
          </div>
        </div>
      </div>
    </div>
  );
};

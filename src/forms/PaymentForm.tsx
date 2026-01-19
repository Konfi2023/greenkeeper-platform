import { useLocalization } from "@/hooks/useLocalization";
import { Row } from "@/components/kit/Row";
import { Divider } from "@/components/kit/Divider";
import Image from "next/image";
import { Formik } from "formik";
import {
  FormikSelect,
  FormikSubmitButton,
  FormikTextField,
} from "@/components/common/Formik";
import clsx from "clsx";

interface PaymentValuesTypes {
  card: string;
  name: string;
  cardNumber: string;
  expireDate: string;
  cvv: string;
  type: string;
}
const initialValues: PaymentValuesTypes = {
  cvv: "",
  card: "",
  cardNumber: "",
  expireDate: "",
  name: "",
  type: "",
};

export const PaymentForm = () => {
  const { t } = useLocalization();

  function handleSubmit(values: PaymentValuesTypes) {}

  return (
    <Row classNames={"w-full min-h-full pt-20 pb-4"}>
      <Formik initialValues={initialValues} onSubmit={handleSubmit}>
        {({ setFieldValue, values }) => (
          <>
            <div className={"max-w-3xl"}>
              <h1 className={"text-3xl font-bold text-dark"}>
                {t("dashboard_payment_title")}
              </h1>
              <p className={"text-md font-semibold text-dark"}>
                {t("dashboard_payment_description")}
              </p>

              <Divider />
            </div>
            <div
              className={clsx(
                "flex flex-row items-stretch justify-between gap-4",
                "max-tablet:flex-col",
              )}
            >
              <div
                className={
                  "w-full max-w-[560px] rounded p-8 bg-light shadow-[3px_4px_14px_0px_#10101030]"
                }
              >
                <div
                  className={
                    "flex flex-row items-stretch justify-between gap-4"
                  }
                >
                  {PAYMENT_METHODS.map((pm) => (
                    <div
                      key={pm.title}
                      className={clsx(
                        "flex-1 flex items-center justify-center border border-gray-300 p-1 rounded-sm cursor-pointer",
                        values.type === pm.title && "border-gray-800 shadow",
                      )}
                      onClick={() => {
                        setFieldValue("type", pm.title);
                      }}
                    >
                      <Image
                        src={pm.logo}
                        alt={pm.title}
                        width={50}
                        height={48}
                        className={"object-cover"}
                      />
                    </div>
                  ))}
                </div>

                <div className={"flex flex-col gap-4 mt-4"}>
                  <FormikSelect
                    name={"card"}
                    label={t("dashboard_payment_used_card")}
                    options={PAYMENT_METHODS.map(({ title }) => ({
                      label: title,
                      value: title,
                    }))}
                  />
                  <FormikTextField
                    name={"name"}
                    label={t("dashboard_payment_card_name")}
                  />
                  <FormikTextField
                    name={"cardNumber"}
                    label={t("dashboard_payment_card_number")}
                  />
                  <div
                    className={
                      "flex flex-row items-center justify-between gap-4"
                    }
                  >
                    <FormikTextField
                      name={"expireDate"}
                      label={t("dashboard_payment_expire_date")}
                    />
                    <FormikTextField
                      name={"name"}
                      label={t("dashboard_payment_card_cvv")}
                    />
                  </div>
                </div>
              </div>
              <div className={"w-full p-8 flex flex-col"}>
                <p className={"text-lg text-dark font-semibold"}>
                  {t("dashboard_paymeny_summary")}
                </p>

                <Divider className={"bg-black"} />

                <div
                  className={"w-full flex items-center justify-between my-2"}
                >
                  <p className={"text-lg font-regular text-dark"}>
                    {t("dashboard_paymeny_amount")}
                  </p>
                  <p
                    className={"text-lg font-regular text-dark"}
                  >{`${100} GFT`}</p>
                </div>

                <div
                  className={"w-full flex items-center justify-between my-2"}
                >
                  <p className={"text-lg font-regular text-dark"}>
                    {t("dashboard_paymeny_price_for_each")}
                  </p>
                  <p
                    className={"text-lg font-regular text-dark"}
                  >{`${1000} €`}</p>
                </div>

                <Divider className={"bg-black"} />

                <div
                  className={"w-full flex items-center justify-between my-2"}
                >
                  <p className={"text-lg font-semibold text-primary"}>
                    {t("dashboard_paymeny_total")}
                  </p>
                  <p
                    className={"text-lg font-semibold text-primary"}
                  >{`${1000} €`}</p>
                </div>

                <FormikSubmitButton className={"w-full mt-8"}>
                  {t("dashboard_paymeny_buy")}
                </FormikSubmitButton>

                <p className={"text-xs font-light text-dark mt-2"}>
                  {t("dashboard_paymeny_submit_hint")}
                </p>
              </div>
            </div>
          </>
        )}
      </Formik>
    </Row>
  );
};

const PAYMENT_METHODS = [
  { title: "ApplePay", logo: "/assets/image/logo/payment/ApplePay.svg" },
  { title: "GooglePay", logo: "/assets/image/logo/payment/GooglePay.svg" },
  { title: "Master Card", logo: "/assets/image/logo/payment/Mastercard.svg" },
  { title: "PayPal", logo: "/assets/image/logo/payment/PayPal.svg" },
  { title: "Visa", logo: "/assets/image/logo/payment/visa-logo.svg" },
];

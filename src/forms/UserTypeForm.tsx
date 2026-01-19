import { Formik } from "formik";
import {
  FormikSubmitButton,
  FormikTextField,
  FormikSelect,
  FormikUploader,
} from "@/components/common/Formik";
import { Row } from "@/components/kit/Row";
import Image from "next/image";
import { useLocalization } from "@/hooks/useLocalization";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@headlessui/react";
import { paths } from "@/config";
import { useSearchParams } from "next/navigation";
import {
  AuthFinalizeRegisterRequestTypes,
  AuthVerifyTokenRequestTypes,
} from "@/services/Auth.api";
import {
  getMedia,
  useFinalizeRegisterMutation,
  useGetCountriesQuery,
  useVerifyTokenMutation,
} from "@/redux/api-slices/api";
import { useAuth } from "@/hooks/useAuth";
import * as Yup from "yup";
import { enqueueSnackbar } from "notistack";
import clsx from "clsx";
import { Skeleton } from "@/components/kit/Skeleton";
import { ENDPOINTS } from "@/services/urls";
import { api } from "@/services/api";
import { Eye } from "lucide-react";

export interface UserTypeValuesTypes {
  userType: "private" | "business" | null;
  name: string;
  lastName: string;
  company?: string;
  address?: string;
  zipCode?: string;
  position?: string;
  country: string;
  taxID?: string;
  houseNo?: string;
  street?: string;
  city: string;
  companyLogo: string;
}

const UserTypeFormSchema = Yup.object().shape({
  userType: Yup.string().required(),
  name: Yup.string().required(),
  lastName: Yup.string().required(),
  country: Yup.object().shape({
    value: Yup.string().required("country is a required field"),
    label: Yup.string().required(),
  }),
  position: Yup.string(),
  company: Yup.string(),
  address: Yup.string(),
  street: Yup.string().required("street is a required field"),
  zipCode: Yup.string().required(),
  city: Yup.string().required(),
  taxID: Yup.string(),
  houseNo: Yup.string().required(),
  companyLogo: Yup.string().required("companyLogo is a required field"),
});

export const UserTypeForm = () => {
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const { t } = useLocalization();
  const { data: countries, isLoading: isLoadingCountries } =
    useGetCountriesQuery({});
  const [_verifyToken, { isLoading: isVerifyingToken }] =
    useVerifyTokenMutation();
  const [finalizeRegister, { isLoading }] = useFinalizeRegisterMutation();

  const verifyToken = searchParams.has("verifyToken")
    ? searchParams.get("verifyToken")
    : null;
  const email = searchParams.has("email") ? searchParams.get("email") : null;

  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [tokenVerified, setTokenVerified] = useState(false);
  const [shouldShowSuccessMessage, setShouldShowSuccessMessage] =
    useState(false);

  const initialValues: UserTypeValuesTypes = {
    userType: null,
    name: "",
    company: "",
    country: "",
    lastName: "",
    position: "",
    taxID: "",
    address: "",
    zipCode: "",
    city: "",
    houseNo: "",
    street: "",
    companyLogo: "",
  };

  // function handleShowSuccessMessage() {
  //   setShouldShowSuccessMessage(true);
  // }
  //
  // function handleHideSuccessMessage() {
  //   setShouldShowSuccessMessage(false);
  // }

  const handleCheckVerification = useCallback(async () => {
    if (!verifyToken && !email) return;
    try {
      const body: AuthVerifyTokenRequestTypes = {
        verifyToken: verifyToken as string,
        email: email!,
        usage: "register",
      };
      const verified = await _verifyToken(body).unwrap();
      if (verified) {
        setTokenVerified(true);
      } else {
        setTokenVerified(false);
      }
    } catch (e: any) {
      console.log("VERIFY TOKEN ERROR ", e);
      setTokenVerified(false);

      if (e?.data?.key === "err.badRequest") {
        enqueueSnackbar(t("auth_sign_up_messages_failed_to_verify_token"), {
          variant: "error",
        });
      } else {
        enqueueSnackbar(t("auth_sign_up_messages_failed_to_verify_token"), {
          variant: "error",
        });
      }
    }
  }, [email, verifyToken]);

  async function handleUpload(file: File): Promise<string> {
    setIsUploadingLogo(true);
    try {
      const body = new FormData();
      body.append("image", file);
      const response = await api.post(ENDPOINTS.media.image, body, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response?.data?.image?.hash;
    } catch (error) {
      console.log("Upload companyLogo Error:", error);
      return "";
    } finally {
      setIsUploadingLogo(false);
    }
  }
  async function handleSubmit(values: UserTypeValuesTypes) {
    try {
      const body: AuthFinalizeRegisterRequestTypes = {
        verifyToken: verifyToken as string,
        // @ts-ignore
        email: email! as string,
        userType: values.userType,
        name: values.name,
        lastName: values.lastName,
        street: values.street,
        houseNo: values.houseNo,
        zipCode: values.zipCode,
        city: values.city,
        // @ts-ignore
        country: values.country?.value,
        ...(values.userType === "business" && {
          companyLogo: values.companyLogo,
          position: values.position,
          company: values.company,
          taxID: values.taxID,
        }),
      };
      // @ts-ignore
      const response = await finalizeRegister(body).unwrap();
      await login(response);
    } catch (e: any) {
      console.log("FINALIZE REGISTER ERROR", e);

      if (e?.data?.key === "err.badRequest") {
        enqueueSnackbar(
          t("auth_sign_up_messages_failed_to_finalize_register"),
          { variant: "error" }
        );
      } else {
        enqueueSnackbar(
          t("auth_sign_up_messages_failed_to_finalize_register"),
          { variant: "error" }
        );
      }
    }
  }

  useEffect(() => {
    handleCheckVerification();
  }, [handleCheckVerification]);

  if ((isVerifyingToken && !tokenVerified) || isLoadingCountries)
    return (
      <Row classNames={"h-[100%] flex justify-center items-center py-20"}>
        <div className={"w-full max-w-[800px]"}>
          <div className={"w-full py-8 flex items-center justify-center"}>
            <Image
              src={"/assets/green-keeper-text-companyLogo.svg"}
              alt={"green-keeper"}
              width={243}
              height={31}
            />
          </div>
          <div
            className={clsx(
              "w-full flex flex-row items-center justify-center gap-4",
              "max-tablet:flex-col"
            )}
          >
            <Skeleton
              className={clsx(
                "w-[390px] py-8 px-12",
                "max-tablet:w-full max-tablet:h-[84px]"
              )}
              height={"300px"}
            />
            <Skeleton
              className={clsx(
                "w-[390px] py-8 px-12",
                "max-tablet:w-full max-tablet:h-[84px]"
              )}
              height={"300px"}
            />
          </div>
        </div>
      </Row>
    );

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={UserTypeFormSchema}
    >
      {({ values, setFieldValue, errors }) => {
        const isBusinessType =
          values.userType && values.userType === "business";

        return (
          <Row
            classNames={
              "h-[100%] bg-newBackground flex justify-center items-center max-tablet:py-20"
            }
          >
            {shouldShowSuccessMessage ? (
              <div
                className={
                  "w-full flex flex-col items-center justify-center gap-5"
                }
              >
                <h1 className={"text-3xl font-bold text-dark"}>
                  {t("auth_sign_up_success_title")}
                </h1>

                <Image
                  src={"/assets/illustrations/Wellcome.svg"}
                  alt={"register success"}
                  width={362}
                  height={177}
                />

                <h1 className={"text-2xl font-semibold text-dark"}>
                  {t("auth_sign_up_success_description")}
                </h1>

                <Button className={"bg-dark text-light py-4 px-12 rounded"}>
                  <Link href={paths.auth.login}>
                    {t("auth_sign_up_success_action")}
                  </Link>
                </Button>
              </div>
            ) : (
              <div className={"w-full max-w-[800px]"}>
                <div className={"w-full py-8 flex items-center justify-center"}>
                  <Image
                    src={"/assets/green-keeper-text-companyLogo.svg"}
                    alt={"green-keeper"}
                    width={243}
                    height={31}
                  />
                </div>
                {tokenVerified ? (
                  values.userType ? (
                    <div
                      className={clsx(
                        "bg-light p-8 rounded-lg flex flex-row-reverse items-stretch justify-between",
                        "max-tablet:flex-col"
                      )}
                    >
                      <div
                        className={
                          "w-full max-w-[338px] flex items-center justify-center"
                        }
                      >
                        <Image
                          src={`/assets/illustrations/${
                            isBusinessType ? "Bussines User" : "Private User"
                          }.svg`}
                          alt={"User Type"}
                          width={isBusinessType ? 338 : 228}
                          height={isBusinessType ? 183 : 185}
                          className={clsx(
                            isBusinessType
                              ? "max-tablet:max-w-[258px]"
                              : "max-tablet:max-w-[170px]"
                          )}
                        />
                      </div>

                      <div className={"flex-1 flex flex-col gap-2"}>
                        {isBusinessType && (
                          <FormikTextField
                            name={"company"}
                            label={t("auth_sign_up_company_name")}
                          />
                        )}
                        {!isBusinessType && (
                          <>
                            <FormikTextField
                              name={"name"}
                              label={t("auth_sign_up_name")}
                            />
                            <FormikTextField
                              name={"lastName"}
                              label={t("auth_sign_up_surname")}
                            />
                          </>
                        )}
                        <FormikTextField
                          name={"street"}
                          label={t("auth_sign_up_street")}
                        />
                        <FormikTextField
                          name={"houseNo"}
                          label={t("auth_sign_up_address_no")}
                        />
                        <FormikTextField
                          name={"zipCode"}
                          label={t("auth_sign_up_zip_code")}
                        />
                        <FormikTextField
                          name={"city"}
                          label={t("auth_sign_up_city")}
                        />
                        <FormikSelect
                          name={"country"}
                          options={
                            countries?.countries?.map((country: any) => ({
                              label: country?.name as string,
                              value: country?._id as string,
                            })) ?? []
                          }
                          label={t("auth_sign_up_country")}
                        />
                        {isBusinessType && (
                          <FormikTextField
                            name={"taxID"}
                            label={t("auth_sign_up_tax_id")}
                          />
                        )}
                        {isBusinessType && (
                          <>
                            <FormikTextField
                              name={"name"}
                              label={t("auth_sign_up_name")}
                            />
                            <FormikTextField
                              name={"lastName"}
                              label={t("auth_sign_up_surname")}
                            />
                          </>
                        )}
                        {isBusinessType && (
                          <div className="flex flex-col gap-1">
                            <p className="text-sm font-normal text-accent-foreground mt-4">
                              {t("auth_sign_up_logo")}
                            </p>
                            <div className="flex flex-row items-center w-full gap-2">
                              <FormikUploader
                                name="companyLogo"
                                cropper
                                cropperAspectRatio={16/9}
                                multiple={false}
                                containerClassName="col-span-2"
                                accept={{
                                  "image/jpeg": [".jpeg"],
                                  "image/png": [".png"],
                                }}
                                onCrop={async (files) => {
                                  const file = files[0];
                                  if (file) {
                                    const hash = await handleUpload(file);
                                    setFieldValue("companyLogo", hash);
                                  }
                                }}
                                disabled={isUploadingLogo}
                                loading={isUploadingLogo}
                              />

                              {values?.companyLogo && (
                                <Link
                                  href={getMedia(values.companyLogo)}
                                  target="_blank"
                                >
                                  <div className="size-8 bg-gray-200 rounded-full flex items-center justify-center">
                                    <Eye size={24} />
                                  </div>
                                </Link>
                              )}
                            </div>

                            {errors?.companyLogo && (
                              <p className="text-xs font-light text-red-500 first-letter:capitalize ">
                                {errors?.companyLogo}
                              </p>
                            )}
                          </div>
                        )}

                        <div className={"ml-auto"}>
                          <FormikSubmitButton loading={isLoading}>
                            {t("auth_sign_up_continue")}
                          </FormikSubmitButton>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      className={
                        "w-full flex flex-col items-stretch justify-between gap-5"
                      }
                    >
                      <div
                        className={
                          "w-full flex flex-row items-center justify-center"
                        }
                      >
                        <h1
                          className={clsx(
                            "text-4xl font-bold text-dark text-center",
                            "max-tablet:text-2xl"
                          )}
                        >
                          {t("auth_sign_up_cards_title")}
                        </h1>
                      </div>
                      <div
                        className={clsx(
                          "w-full flex flex-row items-stretch justify-between gap-4",
                          "max-tablet:flex-col"
                        )}
                      >
                        {USER_TYPES_CARDS.map((card, index) => (
                          <div
                            key={index}
                            className={clsx(
                              "w-full p-8 px-12 bg-light rounded-md flex flex-col items-center justify-center gap-2 cursor-pointer",
                              "max-tablet:flex-row max-tablet:p-4 max-tablet:justify-start"
                            )}
                            onClick={() => {
                              setFieldValue("userType", card.userType);
                            }}
                          >
                            <div className={"max-tablet:max-w-[70px]"}>
                              <Image
                                src={card.image}
                                alt={card.title}
                                width={card.size.width}
                                height={card.size.height}
                                className={clsx(
                                  "w-auto h-[182px]",
                                  "max-tablet:max-h-[50px]"
                                )}
                              />
                            </div>

                            <div
                              className={clsx(
                                "flex flex-col items-center gap-4",
                                "max-tablet:items-start max-tablet:gap-2"
                              )}
                            >
                              <h4 className={"text-lg font-bold text-center"}>
                                {t(card.title)}
                              </h4>
                              <p
                                className={
                                  "text-xs font-light text-dark text-center"
                                }
                              >
                                {t(card.description)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                ) : (
                  <div
                    className={
                      "w-full h-[300px] flex items-center justify-center"
                    }
                  >
                    <h1 className={"text-3xl font-bold text-red-500"}>
                      {t("token_no_verified")}
                    </h1>
                  </div>
                )}
              </div>
            )}
          </Row>
        );
      }}
    </Formik>
  );
};

const USER_TYPES_CARDS = [
  {
    title: "auth_sign_up_card_1_title",
    image: "/assets/illustrations/Private User.svg",
    description: "auth_sign_up_card_1_description",
    userType: "private",
    size: {
      width: 228,
      height: 182,
    },
  },
  {
    title: "auth_sign_up_card_2_title",
    image: "/assets/illustrations/Bussines User.svg",
    description: "I want to compensate my own CO₂ foot print",
    userType: "business",
    size: {
      width: 338,
      height: 182,
    },
  },
];

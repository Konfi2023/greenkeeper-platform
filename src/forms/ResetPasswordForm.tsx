// components
import { Formik } from "formik";
import { Row } from "@/components/kit/Row";
import Image from "next/image";
// hooks
import { useLocalization } from "@/hooks/useLocalization";
import { Alert } from "@/components/kit/Alert";
import {
  FormikSubmitButton,
  FormikTextField,
} from "@/components/common/Formik";
import Link from "next/link";
import { paths } from "@/config";
import { useState } from "react";
import {
  AuthForgotPasswordRequestTypes,
  useForgetPasswordMutation,
} from "@/redux/api-slices/api";
import * as Yup from "yup";

interface ResetPasswordValuesTypes extends AuthForgotPasswordRequestTypes {}

const initialValues: ResetPasswordValuesTypes = { email: "" };

const ForgotPasswordSchema = Yup.object().shape({
  email: Yup.string().email().required(),
});

export const ResetPasswordForm = () => {
  const [shouldShowEmailSentMessage, setShouldShowEmailSendMessage] =
    useState(false);
  const { t } = useLocalization();
  const [forgotPassword, { isLoading }] = useForgetPasswordMutation();

  function handleShowEmailSentMessage() {
    setShouldShowEmailSendMessage(true);
  }

  function handleHideEmailSentMessage() {
    setShouldShowEmailSendMessage(false);
  }

  async function handleSubmit(values: ResetPasswordValuesTypes) {
    try {
      const body = { ...values };
      await forgotPassword(body);
      handleShowEmailSentMessage();
    } catch (err) {
      console.log("RESET PASSWORD ERROR", err);
    }
  }

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={ForgotPasswordSchema}
    >
      {({ values }) => (
        <Row classNames={"bg-newBackground flex justify-center items-center"}>
          {shouldShowEmailSentMessage ? (
            <div className={"w-full max-w-[465px]"}>
              <div className={"w-full py-8 flex items-center justify-center"}>
                <Image
                  src={"/assets/green-keeper-text-logo.svg"}
                  alt={"green-keeper"}
                  width={243}
                  height={31}
                />
              </div>
              <div className={"bg-light p-8 rounded-lg flex flex-col gap-4"}>
                <div className={"w-full flex items-center justify-center"}>
                  <Image
                    src={"/assets/illustrations/Check email vector.svg"}
                    alt={"green-keeper"}
                    width={247}
                    height={174}
                  />
                </div>
                <p className={"text-md text-dark font-normal text-center"}>
                  {t("auth_login_reset_password_sent_email_title")}
                </p>
                <p className={"text-xs text-dark font-normal text-center"}>
                  {t("auth_login_reset_password_sent_email_message")}
                </p>
                <p className={"text-xs text-dark font-normal text-center"}>
                  {values.email}
                </p>

                <p
                  className={
                    "text-primary text-xs font-normal cursor-pointer text-center mt-4"
                  }
                  onClick={handleHideEmailSentMessage}
                >
                  {t("auth_login_reset_password_sent_email_change_email")}
                </p>
              </div>
            </div>
          ) : (
            <div className={"w-full max-w-[465px]"}>
              <div className={"w-full py-8 flex items-center justify-center"}>
                <Image
                  src={"/assets/green-keeper-text-logo.svg"}
                  alt={"green-keeper"}
                  width={243}
                  height={31}
                />
              </div>
              <div className={"bg-light p-8 rounded-lg flex flex-col gap-4"}>
                <div
                  className={"border-b py-4 flex items-center justify-center"}
                >
                  <h2 className={"text-md font-normal"}>
                    {t("auth_login_reset_password")}
                  </h2>
                </div>
                <div
                  className={"flex flex-col items-center justify-center gap-4"}
                >
                  <Alert variant={"primary"}>
                    {t("auth_login_reset_password_message")}
                  </Alert>

                  <FormikTextField
                    name={"email"}
                    label={t("auth_login_email")}
                  />

                  <FormikSubmitButton loading={isLoading}>
                    {t("auth_login_reset_password_send")}
                  </FormikSubmitButton>
                </div>
              </div>
              <div className={"py-2 text-center"}>
                <Link
                  className={"text-primary text-sm font-normal underline"}
                  href={paths.auth.login}
                >
                  {t("auth_login_reset_password_go_login")}
                </Link>
              </div>
            </div>
          )}
        </Row>
      )}
    </Formik>
  );
};

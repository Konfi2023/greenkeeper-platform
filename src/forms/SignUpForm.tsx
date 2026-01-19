import { Formik } from "formik";
import { useLocalization } from "@/hooks/useLocalization";
import { Row } from "@/components/kit/Row";
import {
  FormikCheckbox,
  FormikSubmitButton,
  FormikTextField,
} from "@/components/common/Formik";
import Link from "next/link";
import { paths } from "@/config";
import { useState } from "react";
import * as Yup from "yup";
import { useRegisterMutation } from "@/redux/api-slices/api";
import { enqueueSnackbar } from "notistack";
import { MailCheck, ArrowLeft } from "lucide-react"; // Neues Icon für Success

interface SignUpValuesTypes {
  email: string;
  password: string;
  confirmPassword: string;
  agreement: boolean;
}

const initialValues: SignUpValuesTypes = {
  email: "",
  password: "",
  confirmPassword: "",
  agreement: false,
};

const SignUpFormSchema = Yup.object().shape({
  email: Yup.string().required("E-Mail ist erforderlich").email("Ungültige E-Mail"),
  password: Yup.string().required("Passwort ist erforderlich"),
  confirmPassword: Yup.string().test(
    "passwords-match",
    "Passwörter müssen übereinstimmen",
    function (value) {
      return this.parent.password === value;
    },
  ),
  agreement: Yup.boolean().required().isTrue("Bitte stimme den Bedingungen zu"),
});

export const SignUpForm = () => {
  const { t } = useLocalization();
  const [register, { isLoading }] = useRegisterMutation();

  const [shouldShowEmailSentMessage, setShouldShowEmailSentMessage] =
    useState(false);
  const [shouldResendEmail, setShouldResendEmail] = useState(false);

  function handleShowEmailSentMessage() {
    setShouldShowEmailSentMessage(true);
  }

  function handleHideEmailSentMessage() {
    setShouldShowEmailSentMessage(false);
  }

  async function handleSubmit(values: SignUpValuesTypes) {
    try {
      // API Call simulieren oder durchführen
      const body = {
        email: values.email,
        password: values.password,
      };
      await register(body).unwrap();
      handleShowEmailSentMessage();
    } catch (e: any) {
      console.log("SIGN UP ERROR", e);
      if (e?.data?.key === "err.emailExists") {
        enqueueSnackbar(t("auth_sign_up_messages_email_exists"), {
          variant: "error",
        });
      } else if (e?.data?.key === "err.userNotActive") {
        enqueueSnackbar(t("sign_up_user_not_active"), {
          variant: "error",
        });
      } else if (e?.data?.key === "err.emailExistsVerifyPlease") {
        setShouldResendEmail(true);
        enqueueSnackbar(t("sign_up_email_exists_verify_please"), {
          variant: "error",
        });
      } else {
        enqueueSnackbar(t("auth_sign_up_messages_failed_to_Register"), {
          variant: "error",
        });
      }
    }
  }

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={SignUpFormSchema}
    >
      {({ values }) => (
        <div className="w-full max-w-[480px] px-4">
          
          {/* --- SUCCESS STATE (E-Mail gesendet) --- */}
          {shouldShowEmailSentMessage ? (
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-clean border border-slate-100 flex flex-col items-center text-center gap-6 animate-in fade-in zoom-in-95 duration-300">
              
              {/* Icon statt Bild */}
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-2">
                <MailCheck className="w-10 h-10 text-gk-primary" />
              </div>

              <div>
                <h1 className="text-2xl font-extrabold text-gk-dark mb-2">
                  {t("auth_sign_up_sent_email_title")}
                </h1>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {t("auth_sign_up_sent_email_message")}
                </p>
              </div>

              {/* Hervorgehobene E-Mail */}
              <div className="bg-slate-50 py-3 px-6 rounded-xl w-full border border-slate-100">
                <p className="text-gk-dark font-bold text-lg break-all">
                  {values.email}
                </p>
              </div>

              <div className="w-full flex flex-col gap-3 mt-2">
                <Link href={paths.auth.login || "#"}>
                  <div className="w-full py-3 bg-gk-dark hover:bg-gk-dark/90 text-white font-bold rounded-xl shadow-lg transition-all active:scale-[0.98] cursor-pointer">
                    {t("auth_sign_up_success_action")}
                  </div>
                </Link>

                <button
                  onClick={handleHideEmailSentMessage}
                  className="text-xs text-slate-400 hover:text-gk-primary font-semibold transition-colors mt-2"
                >
                  {t("auth_login_reset_password_sent_email_change_email")}
                </button>
              </div>
            </div>
          ) : (
            
            /* --- NORMALES REGISTRIERUNGS-FORMULAR --- */
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-clean border border-slate-100 flex flex-col gap-6">
              
              <div className="text-center mb-2">
                <h1 className="text-3xl font-extrabold text-gk-dark mb-2">
                  {t("auth_sign_up")}
                </h1>
                <p className="text-slate-500 text-sm">
                  Erstellen Sie ein neues Konto bei Greenkeeper.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <FormikTextField 
                    name="email" 
                    label={t("auth_login_email")} 
                    placeholder="name@beispiel.de"
                    className="bg-slate-50"
                />
                
                <FormikTextField
                  name="password"
                  password
                  label={t("auth_login_password")}
                  placeholder="••••••••"
                  className="bg-slate-50"
                />
                
                <FormikTextField
                  name="confirmPassword"
                  password
                  label={t("auth_login_confirm_password")}
                  placeholder="••••••••"
                  className="bg-slate-50"
                />
                
                <div className="flex items-start py-2">
                  <FormikCheckbox
                    name="agreement"
                    label={t("auth_sign_up_agree_terms")}
                  />
                </div>

                <FormikSubmitButton loading={isLoading} className="w-full py-3 bg-gk-dark hover:bg-gk-dark/90 text-white font-bold rounded-xl shadow-lg transition-all active:scale-[0.98]">
                  {t("auth_sign_up")}
                </FormikSubmitButton>
              </div>

              {/* Footer Links */}
              <div className="relative mt-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-100" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-slate-400">Bereits registriert?</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-sm">
                <Link
                  href={paths.auth.login || "#"}
                  className="w-full text-center font-bold text-gk-primary hover:text-gk-dark hover:underline transition-colors"
                >
                  {t("auth_login_reset_password_go_login")}
                </Link>
              </div>
              
              {shouldResendEmail && (
                 <div className="text-center mt-2">
                    <button className="text-xs text-orange-500 underline hover:text-orange-600">
                        {t("resend_email")}
                    </button>
                 </div>
              )}
            </div>
          )}
        </div>
      )}
    </Formik>
  );
};
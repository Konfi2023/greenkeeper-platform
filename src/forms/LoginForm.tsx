import { Formik, Field } from "formik";
import { FormikSubmitButton, FormikTextField } from "@/components/common/Formik";
import Link from "next/link";
import { useLocalization } from "@/hooks/useLocalization";
import { paths } from "@/config";
import { useLoginMutation } from "@/redux/api-slices/api";
import { useAuth } from "@/hooks/useAuth";
import * as Yup from "yup";
import { enqueueSnackbar } from "notistack";

interface LoginValuesTypes {
  email: string;
  password: string;
  website: string; // Honeypot Feld
}

const initialValues: LoginValuesTypes = {
  email: "",
  password: "",
  website: "", // Honeypot initial leer
};

export const LoginForm = () => {
  const { t } = useLocalization();
  const { login: AuthLogin } = useAuth();
  const [login, { isLoading }] = useLoginMutation();

  const LoginFormSchema = Yup.object().shape({
    email: Yup.string().required(t("error_email_required")).email(t("error_email_invalid")),
    password: Yup.string().required(t("error_password_required")).min(6, t("error_password_min")),
  });

  async function handleSubmit(values: LoginValuesTypes) {
    // --- HONEYPOT CHECK ---
    // Wenn das versteckte Feld 'website' ausgefüllt ist, ist es ein Bot.
    // Wir brechen hier ab (Silent Fail), damit der Bot nicht lernt.
    if (values.website) {
      console.warn("Honeypot triggered. Bot detected.");
      return; 
    }
    // ----------------------

    try {
      const body = {
        email: values.email,
        password: values.password,
      };
      const response = await login(body).unwrap();
      await AuthLogin(response);
    } catch (e: any) {
      console.log("LOGIN ERROR: ", e);
      enqueueSnackbar(t("auth_login_messages_failedToLogin"), { variant: "error" });
    }
  }

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={LoginFormSchema}
    >
      <div className="w-full max-w-[440px] px-4">
        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-clean border border-slate-100 flex flex-col gap-6">
          
          <div className="text-center mb-2">
            <h1 className="text-3xl font-extrabold text-gk-dark mb-2">
              {t("auth_login_login")}
            </h1>
            <p className="text-slate-500 text-sm">
              {t("auth_login_welcome_back")}
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {/* Honeypot Feld: Unsichtbar für echte User */}
            <Field 
              name="website" 
              className="hidden" 
              tabIndex={-1} 
              autoComplete="off" 
            />

            <FormikTextField 
              name="email" 
              label={t("auth_login_email")} 
              placeholder={t("auth_login_email_placeholder")}
              className="bg-slate-50"
            />
            
            <div>
              <FormikTextField
                name="password"
                password
                label={t("auth_login_password")}
                placeholder="••••••••"
                className="bg-slate-50"
              />
              <div className="flex justify-end mt-1">
                <Link
                  href={paths.auth.resetPassword || "#"}
                  className="text-xs font-semibold text-slate-400 hover:text-gk-primary transition-colors"
                >
                  {t("auth_login_forgot_password")}
                </Link>
              </div>
            </div>

            {/* Checkbox wurde hier entfernt */}

            <FormikSubmitButton 
              loading={isLoading} 
              className="w-full py-3 bg-gk-dark hover:bg-gk-dark/90 text-white font-bold rounded-xl shadow-lg transition-all active:scale-[0.98]"
            >
              {t("auth_login_login")}
            </FormikSubmitButton>
          </div>

          <div className="relative mt-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-100" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-slate-400">{t("auth_login_or")}</span>
            </div>
          </div>

          <div className="text-center">
            <Link
              href={paths.auth.signup || "#"}
              className="text-sm font-bold text-gk-primary hover:text-gk-dark hover:underline transition-colors"
            >
              {t("auth_login_forgot_signup")}
            </Link>
          </div>

        </div>
      </div>
    </Formik>
  );
};
import { Formik } from "formik";
import Image from "next/image";
import { Row } from "@/components/kit/Row";
import {
  FormikSubmitButton,
  FormikTextField,
} from "@/components/common/Formik";
import { useLocalization } from "@/hooks/useLocalization";
import { useSearchParams } from "next/navigation";
import { useNewPasswordMutation } from "@/redux/api-slices/api";
import * as Yup from "yup";
import { useRouter } from "next/router";
import { useSnackbar } from "notistack";

interface NewPasswordValuesTypes {
  password: string;
  repeatPassword: string;
}

const initialValues: NewPasswordValuesTypes = {
  password: "",
  repeatPassword: "",
};

const NewPasswordSchema = Yup.object().shape({
  password: Yup.string().required().min(6),
  repeatPassword: Yup.string().test(
    "passwords-match",
    "Passwords must match",
    function (value) {
      return this.parent.password === value;
    },
  ),
});

export const NewPasswordForm = () => {
  const { t } = useLocalization();
  const params = useSearchParams();
  const { enqueueSnackbar } = useSnackbar();
  const { replace } = useRouter();
  const verifyToken = params.has("verifyToken")
    ? params.get("verifyToken")
    : "";
  const email = params.has("email") ? params.get("email") : "";

  const [setNewPassword, { isLoading }] = useNewPasswordMutation();

  async function handleSubmit(values: NewPasswordValuesTypes) {
    try {
      const body = {
        password: values.password,
        verifyToken: verifyToken!,
        email: email!,
      };
      const response = await setNewPassword(body).unwrap();
      replace("/auth/login");
      enqueueSnackbar(t("new_password_success"), { variant: "success" });
    } catch (e: any) {
      enqueueSnackbar(t("failed_to_change_password"), { variant: "error" });
      console.log("NEW PASSWORD ERROR : ", e);
    }
  }

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={NewPasswordSchema}
    >
      <Row classNames={"h-[100%] bg-bg flex justify-center items-center py-20"}>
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
            <FormikTextField
              name={"password"}
              label={t("auth_login_new_password_new_password")}
            />
            <FormikTextField
              name={"repeatPassword"}
              label={t("auth_login_new_password_repeat_password")}
            />
            <FormikSubmitButton loading={isLoading}>
              {t("auth_login_new_password_confirm")}
            </FormikSubmitButton>
          </div>
        </div>
      </Row>
    </Formik>
  );
};

import { Formik } from "formik";
import { UserTypeValuesTypes } from "@/forms/UserTypeForm";
import {
  FormikSelect,
  FormikSubmitButton,
  FormikTextField,
} from "@/components/common/Formik";
import {
  useEditProfileMutation,
  useGetCountriesQuery,
  useGetProfileQuery,
  useDeleteAccountMutation,
} from "@/redux/api-slices/api";
import { useLocalization } from "@/hooks/useLocalization";
import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import { enqueueSnackbar } from "notistack";
import { Skeleton } from "@/components/kit/Skeleton";
import { Button } from "@/components/ui/button";
import { DeleteAccountDialog } from "@/components/common/Dialogs";
import { useAuth } from "@/hooks/useAuth";

interface ProfileValuesTypes extends UserTypeValuesTypes {}

export const ProfileForm = () => {
  const { t } = useLocalization();
  const { push, locale } = useRouter();
  const { logout } = useAuth();

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const { data: profile, isLoading: isProfileLoading } = useGetProfileQuery(
    {},
    { refetchOnMountOrArgChange: true }
  );
  const { data: countries, isLoading: isLoadingCountries } =
    useGetCountriesQuery({});
  const [editProfile, { isLoading: isEditProfileLoading }] =
    useEditProfileMutation();
  const [deleteAccount, { isLoading: isDeleteAccountLoading }] = 
    useDeleteAccountMutation();

  const user = profile?.profile?.user;

  // --- 1. InitialValues: Null-Werte in leere Strings wandeln ---
  const initialValues = useMemo(() => {
    if (countries?.countries && user) {
      
      // Sichere ID-Ermittlung
      const userCountryId = typeof user.country === 'object' && user.country !== null 
          ? (user.country as any)._id 
          : user.country;

      // Helper: Null -> "" (damit React Inputs nicht meckern)
      const toStr = (val: any) => (val === null || val === undefined) ? "" : val;

      return {
        ...user,
        name: toStr(user.name),
        lastName: toStr(user.lastName),
        street: toStr(user.street),
        houseNo: toStr(user.houseNo),
        zipCode: toStr(user.zipCode),
        city: toStr(user.city),
        company: toStr(user.company),
        position: toStr(user.position),
        taxID: toStr(user.taxID),
        userType: user?.userType as ProfileValuesTypes["userType"],
        
        // Das Dropdown braucht ein Objekt {label, value}
        country: {
          label: (user.country as any)?.names?.[locale! || "en"] || "Land wählen",
          value: countries?.countries.find(
            ({ _id }: { _id: string }) => _id === userCountryId
          )?._id,
        },
      };
    }
    return undefined;
  }, [countries?.countries, user, locale]);


  const isBusinessType = user?.userType === "business";

  async function handleSubmit(values: ProfileValuesTypes) {
    try {
      // --- 2. Payload bereinigen (Cleaning) ---
      // Leere Strings ("") müssen zu undefined werden
      const clean = (val: any) => {
          if (val === null || val === undefined) return undefined;
          if (typeof val === 'string' && val.trim() === "") return undefined;
          return typeof val === 'string' ? val.trim() : val;
      };

      // Länder-ID sicher extrahieren
      // @ts-ignore
      let finalCountryId = values.country?.value; // Fall 1: Kommt aus Dropdown (Objekt)
      if (!finalCountryId && typeof values.country === 'string') {
          finalCountryId = values.country; // Fall 2: Wurde nicht angefasst (String ID)
      }

      if (!finalCountryId) {
          throw new Error("Bitte ein Land auswählen.");
      }

      // Das bereinigte Objekt bauen
      const body: any = {
        name: clean(values.name),
        lastName: clean(values.lastName),
        userType: values.userType,
        zipCode: clean(values.zipCode),
        houseNo: clean(values.houseNo),
        street: clean(values.street),
        city: clean(values.city),
        country: finalCountryId,
      };

      // Nur hinzufügen, wenn Business ausgewählt ist
      if (values.userType === "business") {
          body.company = clean(values.company);
          body.position = clean(values.position);
          body.taxID = clean(values.taxID);
      }

      console.log("Sende Daten:", body); 

      await editProfile(body).unwrap();
      
      enqueueSnackbar(t("profile_updated_successfully"), {
        variant: "success",
      });
      
    } catch (e: any) {
      console.error("EDIT PROFILE ERROR : ", e);
      const msg = e?.data?.message || e?.message || t("profile_failed_to_update");
      enqueueSnackbar(msg, {
        variant: "error",
      });
    }
  }

  async function handleDeleteAccount() {
    try {
      await deleteAccount({}).unwrap();
      logout();
      enqueueSnackbar("Konto erfolgreich gelöscht.", { variant: "success" });
      push("/");
    } catch (error) {
      console.log("DELETE ACCOUNT ERROR", error);
      enqueueSnackbar("Fehler beim Löschen des Kontos.", { variant: "error" });
    } finally {
        setIsDeleteModalOpen(false);
    }
  }

  if (isLoadingCountries || isProfileLoading || !initialValues) {
    return (
        <div className={"w-full flex flex-col gap-4"}>
          <Skeleton height={"40px"} />
          <Skeleton height={"40px"} />
          <Skeleton height={"40px"} />
        </div>
    );
  }

  const disabledForm = false; 

  return (
    <>
      <Formik
        initialValues={initialValues} // @ts-ignore
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({}) => {
          return (
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {isBusinessType ? (
                  <div className="md:col-span-2">
                    <FormikTextField
                      name={"company"}
                      label={t("auth_sign_up_company_name")}
                      disabled={disabledForm}
                    />
                  </div>
                ) : (
                  <>
                    <FormikTextField
                      name={"name"}
                      label={t("auth_sign_up_name")}
                      disabled={disabledForm}
                    />
                    <FormikTextField
                      name={"lastName"}
                      label={t("auth_sign_up_surname")}
                      disabled={disabledForm}
                    />
                  </>
                )}
                
                <FormikTextField
                  name={"street"}
                  label={t("auth_sign_up_street")}
                  disabled={disabledForm}
                />
                <FormikTextField
                  name={"city"}
                  label={t("auth_sign_up_city")}
                  disabled={disabledForm}
                />
                <FormikTextField
                  name={"houseNo"}
                  label={t("auth_sign_up_address_no")}
                  disabled={disabledForm}
                />
                <FormikTextField
                  name={"zipCode"}
                  label={t("auth_sign_up_address_plz")}
                  disabled={disabledForm}
                />
                <div className="md:col-span-2">
                    <FormikSelect
                      name={"country"}
                      options={
                        countries?.countries?.map((country: any) => ({
                          label: country?.name as string,
                          value: country?._id as string,
                        })) ?? []
                      }
                      label={t("auth_sign_up_country")}
                      disabled={disabledForm}
                    />
                </div>

                {isBusinessType && (
                  <FormikTextField
                    name={"taxID"}
                    label={t("auth_sign_up_tax_id")}
                    disabled={disabledForm}
                  />
                )}
                
                {isBusinessType && (
                  <>
                    <FormikTextField
                      name={"name"}
                      label={t("auth_sign_up_name")}
                      disabled={disabledForm}
                    />
                    <FormikTextField
                      name={"lastName"}
                      label={t("auth_sign_up_surname")}
                      disabled={disabledForm}
                    />
                     <div className="md:col-span-2">
                        <FormikTextField
                            name={"position"}
                            label={t("auth_sign_up_position")}
                            disabled={disabledForm}
                        />
                     </div>
                  </>
                )}
              </div>

              <div className="w-full flex flex-col-reverse md:flex-row items-center justify-between gap-4 mt-8 pt-8 border-t border-slate-100">
                 <Button
                    type="button"
                    variant={"outline"}
                    className="w-full md:w-auto border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 hover:border-red-300 transition-all"
                    onClick={() => setIsDeleteModalOpen(true)}
                  >
                    {t("delete_account_action") || "Konto unwiderruflich löschen"}
                  </Button>

                <div className="w-full md:w-auto">
                    <FormikSubmitButton
                      disabled={disabledForm}
                      loading={isEditProfileLoading}
                      className="w-full md:w-auto bg-gk-dark hover:bg-gk-dark/90 text-white"
                    >
                      {t("dashboard_edit_profile_save")}
                    </FormikSubmitButton>
                </div>
              </div>
            </div>
          );
        }}
      </Formik>

      <DeleteAccountDialog 
        isOpen={isDeleteModalOpen} 
        onClose={() => setIsDeleteModalOpen(false)}
        onAccept={handleDeleteAccount}
        isLoading={isDeleteAccountLoading}
      />
    </>
  );
};
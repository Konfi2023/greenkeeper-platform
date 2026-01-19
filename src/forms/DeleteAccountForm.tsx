import { DeleteAccountDialog } from "@/components/common/Dialogs";
import { Row } from "@/components/kit/Row";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useLocalization } from "@/hooks/useLocalization";
import { useDeleteAccountMutation } from "@/redux/api-slices/api";
import { useRouter } from "next/router";
import { enqueueSnackbar } from "notistack";
import { useState } from "react";

export const DeleteAccountForm = () => {
  const { t } = useLocalization();
  const { logout } = useAuth();
  const { replace } = useRouter();
  const [deleteAccount, { isLoading: isDeleteAccountLoading }] =
    useDeleteAccountMutation();
  const [openDeleteAccountDialog, setOpenDeleteAccountDialog] = useState(false);

  function handleOpenDeleteAccountDialog() {
    setOpenDeleteAccountDialog(true);
  }
  function handleCloseDeleteAccountDialog() {
    setOpenDeleteAccountDialog(false);
  }
  async function handleDeleteAccount() {
    try {
      await deleteAccount({}).unwrap();
      logout();
      enqueueSnackbar("Your account deleted successfully", {
        variant: "success",
      });
      replace("/dashboard");
    } catch (error) {
      console.log("DELETE ACCOUNT ERROR", error);

      enqueueSnackbar("Failed to delete account", {
        variant: "error",
      });
    }
  }
  return (
    <div>
      <Row classNames="min-h-full flex flex-col rounded items-start gap-4 bg-light p-8 max-tablet:pt-20 h-full">
        <div className="w-full py-10 flex flex-col gap-20">
          <h1
            className={
              "text-2xl text-center leading-10 whitespace-pre-line font-semibold"
            }
          >
            {t("delete_account_title")}
          </h1>

          <div className="w-64 mx-auto">
            <Button
              size={"lg"}
              onClick={handleOpenDeleteAccountDialog}
              className="rounded bg-error-light border border-error text-error hover:text-error-dark hover:bg-error-light"
            >
              {t("delete_account_action")}
            </Button>
          </div>
        </div>

        <DeleteAccountDialog
          isOpen={openDeleteAccountDialog}
          onAccept={handleDeleteAccount}
          onClose={handleCloseDeleteAccountDialog}
          isLoading={isDeleteAccountLoading}
        />
      </Row>
    </div>
  );
};

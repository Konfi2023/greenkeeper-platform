import {
  Dialog,
  DialogPanel,
  DialogTitle,
  DialogBackdrop,
} from "@headlessui/react";
import { FC } from "react";
import { useLocalization } from "@/hooks/useLocalization";
import { LoadingButton } from "@/components/kit/LoadingButton";
import { Button } from "@/components/ui/button";

interface ICompensationDeleteDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept: () => void;
  isLoading: boolean;
}

export const CompensationDeleteDialog: FC<ICompensationDeleteDialogProps> = (
  props,
) => {
  const { onClose, isOpen, onAccept, isLoading } = props;

  const { t } = useLocalization();
  return (
    <Dialog
      open={isOpen}
      as="div"
      className="relative z-[99999] focus:outline-none"
      onClose={onClose}
    >
      <DialogBackdrop className="fixed inset-0 bg-black/30" />
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <DialogPanel
            transition
            className="w-full max-w-md rounded-xl bg-white p-6 backdrop-blur-2xl duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0"
          >
            <DialogTitle
              as="h3"
              className="text-base/7 font-medium text-dark text-center"
            >
              {t("dashboard_compensation_dialog_title")}
            </DialogTitle>
            <div className="mt-4 flex flex-row items-center justify-center gap-2">
              <div className={"flex-1"}>
                <Button
                  className="inline-flex w-full justify-center items-center gap-2 rounded-md border border-gray-700 py-1.5 px-3 text-sm/6 font-semibold text-gray-700 shadow-inner shadow-white/10 focus:outline-none data-[focus]:outline-1 data-[focus]:outline-white data-[open]:bg-gray-700"
                  onClick={onClose}
                  disabled={isLoading}
                >
                  {t("dashboard_project_delete_action_no")}
                </Button>
              </div>
              <div className={"flex-1"}>
                <LoadingButton
                  className="w-full inline-flex justify-center items-center gap-2 rounded-md bg-primary"
                  disabled={isLoading}
                  loading={isLoading}
                  onClick={onAccept}
                >
                  {t("dashboard_project_delete_action_yes")}
                </LoadingButton>
              </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};

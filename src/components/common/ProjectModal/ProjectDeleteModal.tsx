import {
  Button,
  Dialog,
  DialogPanel,
  DialogTitle,
  DialogBackdrop,
} from "@headlessui/react";
import { FC } from "react";
import { useLocalization } from "@/hooks/useLocalization";
import { ProjectValuesTypes } from "@/components/common/ProjectModal/ProjectModal";

interface ProjectDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept: () => void;
  isLoading: boolean;
  project: ProjectValuesTypes;
}

export const ProjectDeleteModal: FC<ProjectDeleteModalProps> = (props) => {
  const { onClose, isOpen, onAccept, isLoading, project } = props;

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
            <DialogTitle as="h3" className="text-base/7 font-medium text-dark">
              {t("dashboard_project_delete_title").replace(
                "--name--",
                project?.name,
              )}
            </DialogTitle>
            <p className="mt-2 text-sm/6 text-dark/50">
              {t("dashboard_project_delete_description")}
            </p>
            <div className="mt-4 flex flex-row items-center gap-2">
              <Button
                className="inline-flex items-center gap-2 rounded-md border border-gray-700 py-1.5 px-3 text-sm/6 font-semibold text-gray-700 shadow-inner shadow-white/10 focus:outline-none data-[focus]:outline-1 data-[focus]:outline-white data-[open]:bg-gray-700"
                onClick={onClose}
                disabled={isLoading}
              >
                {t("dashboard_project_delete_action_no")}
              </Button>
              <Button
                className="inline-flex items-center gap-2 rounded-md bg-red-500 py-1.5 px-3 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:outline-none data-[hover]:bg-red-600 data-[focus]:outline-1 data-[focus]:outline-white data-[open]:bg-red-700"
                disabled={isLoading}
                onClick={onAccept}
              >
                {t("dashboard_project_delete_action_yes")}
              </Button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};

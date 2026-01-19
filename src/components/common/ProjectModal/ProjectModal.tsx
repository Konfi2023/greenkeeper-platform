import {
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { useLocalization } from "@/hooks/useLocalization";
import { Formik } from "formik";
import {
  FormikSubmitButton,
  FormikTextField,
} from "@/components/common/Formik";
import { FC, useState } from "react";
import {
  ProjectCreateRequestTypes,
  useCreateProjectMutation,
  useEditProjectMutation,
} from "@/redux/api-slices/api";
import * as Yup from "yup";
import clsx from "clsx";
import { useSnackbar } from "notistack";
import { FormikDatepicker } from "@/components/common/Formik/FormikDatePicker";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CircleX, OctagonX } from "lucide-react";
import { Label } from "@/components/ui/label";
import { IProject } from "@/types/project.types"; // <--- WICHTIG: Import hinzugefügt

export interface ProjectValuesTypes
  extends ProjectCreateRequestTypes,
    Pick<IProject, "certificateBurnHash"> {
  co2Compensation?: number;
  _id?: string;
  user?: string;
  createdAt?: string;
  startDate?: string;
  endDate?: string;
}

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  isEdit?: boolean;
  project?: ProjectValuesTypes;
}

const CreateProjectSchema = Yup.object().shape({
  name: Yup.string().required(),
  co2: Yup.number().min(1).required(),
  description: Yup.string().required(),
  startDate: Yup.string().required(),
  endDate: Yup.string().required(),
});

export const ProjectModal: FC<ProjectModalProps> = (props) => {
  const { onClose, isOpen, isEdit, project } = props;

  const { t } = useLocalization();
  const [error, setError] = useState<string | null>(null);
  const { enqueueSnackbar } = useSnackbar();
  const [createProject, { isLoading: isCreatingProject }] =
    useCreateProjectMutation();
  const [editProject, { isLoading: isEditingProject }] =
    useEditProjectMutation();

  // FIX: Hier wurde der Fehler behoben (certificateBurnHash im else-Block ergänzt)
  const initialValues: ProjectValuesTypes =
    isEdit && project
      ? {
          name: project.name,
          co2: project.co2,
          description: project.description,
          _id: project._id,
          co2Compensation: project.co2Compensation,
          createdAt: project.createdAt,
          user: project.user,
          startDate: project.startDate,
          endDate: project.endDate,
          certificateBurnHash: project.certificateBurnHash || "",
        }
      : {
          name: "",
          co2: 0,
          description: "",
          startDate: "",
          endDate: "",
          certificateBurnHash: "", // <--- DIESE ZEILE HAT GEFEHLT
        };

  async function handleSubmit(values: ProjectValuesTypes) {
    try {
      const body = {
        name: values.name,
        co2: values.co2,
        description: values.description,
        startDate: values.startDate!,
        endDate: values.endDate!,
      };
      if (isEdit) {
        await editProject({ ...body, _id: values._id! }).unwrap();
      } else {
        await createProject(body).unwrap();
      }
      onClose();
      enqueueSnackbar(t("project_create_success"), { variant: "success" });
    } catch (e: any) {
      console.log("CREATE PROJECT ERROR :", e);
      if (e?.data?.key === "err.co2NotAcceptable") {
        setError("Co2 cannot be lower than used GFTs");
        enqueueSnackbar(e?.data?.message, {
          variant: "error",
        });
      } else {
        setError(t("project_create_failed"));
        enqueueSnackbar(t("project_create_failed"), { variant: "error" });
      }
    }
  }

  return (
    <>
      <Dialog
        open={isOpen}
        as="div"
        className="relative z-[99999] focus:outline-none overflow-visible"
        onClose={onClose}
      >
        {/* Backdrop und Container */}
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto bg-black/30 backdrop-blur-sm">
          <div className={clsx("flex min-h-full items-center justify-center p-4")}>
            <DialogPanel
              transition
              className="w-full max-w-[800px] rounded-2xl bg-white p-8 shadow-2xl duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0"
            >
              {/* Header des Modals */}
              <div
                className={
                  "w-full flex flex-row items-center justify-between mb-4"
                }
              >
                <div></div>
                <DialogTitle
                  as="h1"
                  className="text-2xl font-bold text-gk-dark text-center"
                >
                  {t(
                    isEdit
                      ? "dashboard_project_modal_edit_title"
                      : "dashboard_project_modal_create_title"
                  )}
                </DialogTitle>

                <OctagonX
                  onClick={onClose}
                  className={"size-6 cursor-pointer text-slate-400 hover:text-red-500 transition-colors"}
                />
              </div>
              
              <p className="text-sm font-normal text-slate-500 text-center max-w-[600px] mx-auto mb-8">
                {t("dashboard_project_modal_description")}
              </p>

              <div
                className={clsx(
                  "w-full max-w-[500px] mx-auto",
                  "max-tablet:max-w-full"
                )}
              >
                <Formik
                  initialValues={initialValues}
                  onSubmit={handleSubmit}
                  validationSchema={CreateProjectSchema}
                >
                  {({ values }) => {
                    return (
                      <div className={"w-full flex flex-col gap-5"}>
                        {error && (
                          <Alert variant={"destructive"}>
                            <CircleX className="h-4 w-4" />
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                          </Alert>
                        )}
                        
                        <FormikTextField
                          name={"name"}
                          label={t("dashboard_project_modal_name")}
                          placeholder={t("project_placeholder_project_name")}
                        />
                        
                        <FormikTextField
                          type={"number"}
                          name={"co2"}
                          label={t("dashboard_project_modal_co2_emissions")}
                          placeholder={t("project_placeholder_co2emission")}
                        />
                        
                        <FormikTextField
                          name={"description"}
                          label={t(
                            "dashboard_project_modal_description_field"
                          )}
                          placeholder={t("project_placeholder_description")}
                          multiline
                        />
                        
                        <div>
                            <Label
                              className={
                                "text-xs font-medium text-primary-dark mb-2 block"
                              }
                            >
                              {t("compensation_period")}
                            </Label>
                            <div className="grid grid-cols-2 gap-4">
                                <FormikDatepicker
                                  name={"startDate"}
                                  label={t("startDate")}
                                />
                                <FormikDatepicker
                                  name={"endDate"}
                                  label={t("endDate")}
                                  minDate={values?.startDate}
                                  disabled={!values?.startDate}
                                />
                            </div>
                        </div>

                        <FormikSubmitButton
                          loading={isCreatingProject || isEditingProject}
                          className={"w-full mt-4 bg-gk-primary hover:bg-gk-primary/90 text-white"}
                        >
                          {t(
                            isEdit
                              ? "dashboard_project_modal_edit_title"
                              : "dashboard_project_modal_create_title"
                          )}
                        </FormikSubmitButton>
                      </div>
                    );
                  }}
                </Formik>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
};
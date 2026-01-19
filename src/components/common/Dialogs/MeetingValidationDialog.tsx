import { useLocalization } from "@/hooks/useLocalization";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  DialogBackdrop,
} from "@headlessui/react";
import { FC, memo, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Form, Formik, useFormikContext } from "formik";
import { FormikSubmitButton, FormikTextField } from "../Formik";
import * as Yup from "yup";
import { MeetingValidationSuccessIllustration } from "@/assets/illustrations/MeetingValidationSuccessIllustration";
import { useTimer } from "@/hooks/useTimer";
import { cn } from "@/lib/utils";
import Link from "next/link";

const MeetingValidationCodeValidation = Yup.object().shape({
  code: Yup.string().required(),
});

interface MeetingValidationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: any, callback?: () => void) => void;
  isLoading: boolean;
  values: any;
  onResend: () => void;
}

const MeetingValidationDialog: FC<MeetingValidationDialogProps> = (
  props
) => {
  const { isOpen, onClose, isLoading, onSubmit, values, onResend } = props;

  const { resetForm } = useFormikContext();
  const { t } = useLocalization();
  const [step, setStep] = useState(1);

  const calendlyDate = values.scheduleDate.split("T")[0].replaceAll("/", "-");
  const calendlyMonth = calendlyDate.slice(0, -3);
  const calendlyFulldate = new Date(
    `${calendlyDate}T${values.scheduleTime}:00.000Z`
  )
    .toISOString()
    .slice(0, -8);
  const calendlyLink = `${process.env.NEXT_PUBLIC_CALENDLY}/${calendlyFulldate}+02:00?date=${calendlyDate}&month=${calendlyMonth}`;

  const renderStepContent = useMemo(() => {
    if (step === 2) {
      return (
        <div className="flex flex-col gap-6 items-center justify-center">
          <MeetingValidationSuccessIllustration />

          <h4 className="whitespace-pre-line text-base font-medium text-dark text-center">
            {t("meeting_page_dialog_step_2_description")}
          </h4>

          <p className="text-xs font-normal text-dark">
            {t("meeting_page_dialog_step_2_subtitle")}
          </p>

          <div className="flex flex-row items-center gap-2 w-full">
            <Button
              asChild
              className="w-full bg-tertiary hover:bg-tertiary-dark"
            >
              <Link href={calendlyLink} target="_blank">
                {t("meeting_page_dialog_step_verify_code_calendly")}
              </Link>
            </Button>
            <Button className="w-full" onClick={() => onClose()}>
              {t("meeting_page_dialog_step_verify_code_submit")}
            </Button>
          </div>
        </div>
      );
    } else {
      return (
        <Formik
          initialValues={{ code: "", email: values.email }}
          onSubmit={(values) => {
            onSubmit(values, () => {
              setStep(2);
              resetForm();
            });
          }}
          validationSchema={MeetingValidationCodeValidation}
        >
          {({ values }) => (
            <Form className="w-full flex flex-col gap-6">
              <FormikTextField
                name="code"
                label={t("meeting_page_dialog_step_verify_code")}
                placeholder={t(
                  "meeting_page_dialog_step_verify_code_placeholder"
                )}
                type="number"
              />

              <p className="text-xs font-normal text-dark text-center">
                {`${t(
                  "meeting_page_dialog_step_verify_code_subtitle"
                )}`.replace("--email--", values?.email)}
              </p>

              <ResendLink isOpen={isOpen} onResend={onResend} />

              <div className="w-full">
                <FormikSubmitButton
                  onClick={() => {}}
                  type="submit"
                  className="!w-full"
                  loading={isLoading}
                >
                  {t("meeting_page_dialog_step_verify_code_submit")}
                </FormikSubmitButton>
              </div>
            </Form>
          )}
        </Formik>
      );
    }
  }, [step, values]);

  useEffect(() => {
    setStep(1);
  }, []);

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
            className="w-full max-w-xl rounded-xl bg-white p-6 backdrop-blur-2xl duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0"
          >
            <DialogTitle
              as="h3"
              className="text-3xl font-bold text-dark text-center"
            >
              {t(`meeting_page_dialog_step_${step}_title`)}
            </DialogTitle>
            <div className="mt-4 flex flex-row items-center justify-center gap-2">
              {renderStepContent}
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};

// export const MeetingValidationDialog = memo(_MeetingValidationDialog);

const ResendLinkComponent = ({ onResend, isOpen }: { isOpen: boolean; onResend: () => void }) => {
  const timer = useTimer(120);
  const { t } = useLocalization();

  useEffect(() => {
    if (isOpen) {
      timer.trigger();
    }
  }, [isOpen]);

  return (
    <p
      className={cn(
        "text-xs font-normal text-secondary underline text-center cursor-pointer",
        { "pointer-events-none text-slate-700": !timer.isTimeUp }
      )}
      onClick={() => {
        if (timer.isTimeUp) {
          onResend();
        }
      }}
    >
      {t("meeting_page_dialog_step_verify_code_resend")}
    </p>
  );
};

const ResendLink = memo(ResendLinkComponent);
ResendLink.displayName = "ResendLink";


export default MeetingValidationDialog;

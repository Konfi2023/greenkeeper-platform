import { Dialog, DialogPanel, DialogTitle, DialogBackdrop } from "@headlessui/react";
import { FC, useState, useEffect } from "react";
import { useLocalization } from "@/hooks/useLocalization";
import { LoadingButton } from "@/components/kit/LoadingButton";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckSquare, Square, Info } from "lucide-react";
import Link from "next/link";

interface IDeleteAccountDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept?: () => void;
  isLoading: boolean;
}

export const DeleteAccountDialog: FC<IDeleteAccountDialogProps> = (props) => {
  const { onClose, isOpen, onAccept, isLoading } = props;
  const { t } = useLocalization();
  
  // State für die Checkbox
  const [isChecked, setIsChecked] = useState(false);

  // Reset beim Öffnen/Schließen
  useEffect(() => {
    if (isOpen) setIsChecked(false);
  }, [isOpen]);

  return (
    <Dialog
      open={isOpen}
      as="div"
      className="relative z-[99999] focus:outline-none"
      onClose={onClose}
    >
      <DialogBackdrop className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity" />
      
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <DialogPanel
            className="w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0 border border-slate-100"
          >
            <div className="flex flex-col items-center text-center gap-4">
              
              {/* Icon */}
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-2">
                <AlertTriangle className="w-8 h-8" />
              </div>

              <DialogTitle as="h3" className="text-2xl font-bold text-gk-dark">
                {t("DeleteAccount.modal_title") || "Konto löschen?"}
              </DialogTitle>
              
              {/* Warntext */}
              <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl text-sm text-orange-800 text-left">
                 <p className="leading-relaxed">
                   {t("DeleteAccount.warning_text") || "Zertifikate bleiben erhalten..."}
                 </p>
              </div>

              {/* Checkbox Bereich */}
              <div 
                className="flex items-start gap-3 text-left cursor-pointer group p-2 rounded-lg hover:bg-slate-50 transition-colors"
                onClick={() => setIsChecked(!isChecked)}
              >
                <div className={`mt-0.5 shrink-0 ${isChecked ? "text-gk-primary" : "text-slate-300 group-hover:text-slate-400"}`}>
                    {isChecked ? <CheckSquare className="w-6 h-6" /> : <Square className="w-6 h-6" />}
                </div>
                <p className="text-sm text-slate-600 select-none">
                    {t("DeleteAccount.checkbox_label") || "Ich bestätige..."}
                </p>
              </div>

              {/* Buttons */}
              <div className="w-full flex flex-col gap-3 mt-4">
                <LoadingButton
                  className={`w-full py-4 text-white font-bold rounded-xl shadow-md transition-all ${
                     isChecked 
                     ? "bg-red-500 hover:bg-red-600" 
                     : "bg-slate-200 text-slate-400 cursor-not-allowed"
                  }`}
                  loading={isLoading}
                  onClick={onAccept}
                  disabled={!isChecked}
                >
                  {t("DeleteAccount.button_delete") || "Konto unwiderruflich löschen"}
                </LoadingButton>
                
                <Button
                  className="w-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 py-3"
                  onClick={onClose}
                  disabled={isLoading}
                >
                  {t("DeleteAccount.button_cancel") || "Abbrechen"}
                </Button>
              </div>

              {/* Support Link */}
              <div className="mt-4 pt-4 border-t border-slate-100 w-full">
                 <p className="text-xs text-slate-400 flex flex-col gap-1 items-center">
                    <span>{t("DeleteAccount.support_hint")}</span>
                    <Link href="mailto:support@greenkeeper.eco" className="text-gk-primary font-bold hover:underline flex items-center gap-1">
                        <Info className="w-3 h-3" /> {t("DeleteAccount.contact_support")}
                    </Link>
                 </p>
              </div>

            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};
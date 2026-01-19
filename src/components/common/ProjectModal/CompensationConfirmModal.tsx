import { FC } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Lock } from "lucide-react";
import { useLocalization } from "@/hooks/useLocalization"; // <--- NEU

interface CompensationConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  amount: number;
  isLoading: boolean;
}

export const CompensationConfirmModal: FC<CompensationConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  amount,
  isLoading,
}) => {
  const { t } = useLocalization(); // <--- NEU

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-[99999]">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-gk-dark/60 backdrop-blur-sm transition-opacity" aria-hidden="true" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-200">
          
          <div className="w-16 h-16 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mb-6">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <DialogTitle className="text-2xl font-extrabold text-gk-dark mb-4">
            {t("CompensationModal.title")}
          </DialogTitle>

          <p className="text-slate-500 mb-4 leading-relaxed">
            {t("CompensationModal.description").replace("--amount--", amount.toString())}
          </p>

          {/* Der neue Warnhinweis */}
          <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl mb-6 flex gap-3 text-left">
             <Lock className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
             <p className="text-xs text-slate-500 font-medium">
                {t("CompensationModal.warning_lock")}
             </p>
          </div>

          <div className="flex flex-col w-full gap-3">
            <Button 
                onClick={onConfirm} 
                disabled={isLoading}
                className="w-full py-6 text-lg bg-orange-500 hover:bg-orange-600 text-white shadow-lg font-bold"
            >
                {isLoading ? "Verarbeite..." : t("CompensationModal.confirm")}
            </Button>
            
            <button 
                onClick={onClose}
                disabled={isLoading}
                className="text-slate-400 hover:text-gk-dark font-bold text-sm py-2"
            >
                {t("CompensationModal.cancel")}
            </button>
          </div>

        </DialogPanel>
      </div>
    </Dialog>
  );
};
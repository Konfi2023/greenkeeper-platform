import { FC } from "react";
import { useLocalization } from "@/hooks/useLocalization";
import { useRouter } from "next/router";
import { Button } from "@/components/ui/button";
import { Wallet, TreeDeciduous, Plus, ArrowRight } from "lucide-react";

interface WalletCardProps {
  availableToken: number;
  spentToken: number;
  walletAddress: string;
}

export const WalletCard: FC<WalletCardProps> = (props) => {
  const { availableToken, spentToken } = props;
  const { push } = useRouter();
  const { t } = useLocalization();

  return (
    // FIX: p-6 statt p-8 für Konsistenz
    <div className="w-full bg-white rounded-3xl p-6 shadow-clean border border-slate-100 relative overflow-hidden">
      
      <div className="absolute top-0 right-0 w-64 h-64 bg-gk-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        
        {/* LINKER TEIL BLEIBT GLEICH */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 flex-1">
          <div className="w-14 h-14 bg-green-50 text-gk-primary rounded-2xl flex items-center justify-center shadow-sm">
            <Wallet className="w-7 h-7" />
          </div>
          <div className="text-center md:text-left">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
              {t("wallet_card_charge_token_available")}
            </p>
            <div className="flex items-baseline justify-center md:justify-start gap-1">
              <span className="text-4xl font-extrabold text-gk-dark">
                {availableToken}
              </span>
              <span className="text-lg font-bold text-gk-primary">GFT</span>
            </div>
          </div>
        </div>

        <div className="hidden md:block w-px h-16 bg-slate-100" />

        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 flex-1">
          <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center">
            <TreeDeciduous className="w-6 h-6" />
          </div>
          <div className="text-center md:text-left">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
              {t("wallet_card_charge_token_spent")}
            </p>
            <div className="flex items-baseline justify-center md:justify-start gap-1">
              <span className="text-2xl font-bold text-slate-700">
                {spentToken}
              </span>
              <span className="text-sm font-bold text-slate-400">GFT</span>
            </div>
          </div>
        </div>

        {/* RECHTER TEIL: Button mit fester Breite */}
        <div className="w-full md:w-auto mt-4 md:mt-0">
          <Button
            onClick={() => push("/dashboard/charge")}
            // FIX: w-[180px] erzwingt exakte Bündigkeit mit den anderen Buttons
            className="w-full md:w-[180px] h-auto py-3 bg-gk-dark hover:bg-gk-dark/90 text-white rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group"
          >
            <Plus className="w-5 h-5 bg-white/20 rounded-full p-0.5" />
            <span className="font-bold">{t("wallet_card_charge_charge_gft")}</span>
          </Button>
        </div>

      </div>
    </div>
  );
};
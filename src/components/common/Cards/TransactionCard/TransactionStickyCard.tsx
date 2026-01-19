import { FC, useState } from "react";
import { useLocalization } from "@/hooks/useLocalization";
import { getDate } from "@/utils/dateFormat";
import { Button } from "@/components/ui/button";
import { Download, Loader2, ExternalLink, ShieldCheck, FileCheck } from "lucide-react";
import { api } from "@/services/api";
import { ENDPOINTS } from "@/services/urls";
import FileSaver from "file-saver";
import { enqueueSnackbar } from "notistack";
import Link from "next/link";

interface TransactionStickyCardProps {
  transaction: any;
  products: any[];
  gftPrice: number;
}

export const TransactionStickyCard: FC<TransactionStickyCardProps> = ({ transaction, products, gftPrice }) => {
  const { t } = useLocalization();
  const [isDownloading, setIsDownloading] = useState(false);

  const isChargeType = transaction?.type === 1;
  const isByAdmin = transaction?.byAdmin;
  const isUserGerman = transaction?.user?.country?.names?.en === "Germany";

  const totalGFT = transaction?.virtualGFT || 0;
  
  // --- LOGIK FÜR AUFLADUNG (Geld) ---
  const paidAmount = transaction?.buyPayment?.paidAmount || 0;
  const displayPrice = `${paidAmount.toFixed(2)} €`;

  async function handleDownloadInvoice() {
    if (!transaction?.buyPayment?._id) return;
    setIsDownloading(true);
    try {
        const response = await api.post(
            ENDPOINTS.transactions.syncInvoice,
            { buyPaymentId: transaction.buyPayment._id },
            { responseType: "blob" }
        );
        
        const fileName = `Rechnung_${getDate(transaction.createdAt, "dot")}.pdf`;
        FileSaver.saveAs(response.data, fileName);
        enqueueSnackbar("Rechnung heruntergeladen", { variant: "success" });
    } catch (e) {
        console.error(e);
        enqueueSnackbar("Fehler beim Download", { variant: "error" });
    } finally {
        setIsDownloading(false);
    }
  }

  // --- LOGIK FÜR KOMPENSATION (Audit) ---
  // Annahme: Der Hash liegt im Transaction-Objekt oder im Projekt
  const burnHash = transaction?.hash || transaction?.certificateBurnHash || "0x..."; 
  // Hier müsstest du deine echte Explorer-URL einfügen (z.B. Polygonscan)
  const explorerUrl = `https://polygonscan.com/tx/${burnHash}`; 
  const projectName = transaction?.project?.name || products[0]?.name || "-";

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm sticky top-24">
      
      {/* HEADER */}
      <div className="flex items-center gap-3 border-b border-slate-50 pb-4 mb-4">
        <div className={`p-2 rounded-xl ${isChargeType ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-600"}`}>
            {isChargeType ? <FileCheck className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
        </div>
        <h3 className="font-bold text-gk-dark">
            {isChargeType ? t("transactions_detail_payment_details") : t("transactions_proof_title")}
        </h3>
      </div>

      <div className="flex flex-col gap-4 text-sm">
        
        {/* BASIS DATEN (Immer sichtbar) */}
        <Row label={t("transactions_card_date")} value={getDate(transaction.createdAt, "dot")} />
        <Row label={t("transactions_detail_transaction_id")} value={transaction._id} mono />
        <Row label={t("transactions_status")} value={t("transactions_status_confirmed")} highlightColor="text-green-600" />
        
        <div className="my-2 border-t border-slate-50" />

        {/* FALLUNTERSCHEIDUNG */}
        {isChargeType ? (
            /* --- CHARGE ANSICHT --- */
            <>
                <Row label={t("transactions_card_total")} value={`+${totalGFT} GFT`} bold highlightColor="text-green-600" />
                <Row 
                    label={t("transactions_card_price")} 
                    value={isByAdmin ? t("admin_donation") : displayPrice} 
                    bold 
                />
                {isUserGerman && !isByAdmin && (
                    <p className="text-xs text-slate-400 text-right -mt-2">{t("tax_19_percent")}</p>
                )}
                
                {!isByAdmin && (
                    <Button 
                        onClick={handleDownloadInvoice} 
                        disabled={isDownloading}
                        className="w-full mt-6 bg-gk-dark text-white hover:bg-gk-dark/90"
                    >
                        {isDownloading ? <Loader2 className="animate-spin w-4 h-4" /> : <Download className="w-4 h-4 mr-2" />}
                        {t("download_invoice")}
                    </Button>
                )}
            </>
        ) : (
            /* --- BURN ANSICHT --- */
            <>
                 <Row label={t("transactions_card_total")} value={`-${totalGFT} GFT`} bold highlightColor="text-orange-600" />
                 <Row label={t("transactions_linked_project")} value={projectName} />
                 
                 {/* Hash nur anzeigen, wenn er echt aussieht (länger als 5 Zeichen) */}
                 {burnHash && burnHash.length > 5 && (
                    <>
                        <div className="mt-2">
                            <span className="text-slate-500 text-xs uppercase font-bold tracking-wider">{t("transactions_blockchain_hash")}</span>
                            <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 font-mono text-xs text-slate-600 break-all mt-1">
                                {burnHash}
                            </div>
                        </div>

                        <Link href={explorerUrl} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" className="w-full mt-6 border-slate-200 text-slate-600 hover:text-gk-primary hover:bg-green-50">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                {t("transactions_view_explorer")}
                            </Button>
                        </Link>
                    </>
                 )}
            </>
        )}

      </div>
    </div>
  );
};

// Hilfskomponente für Zeilen
const Row = ({ label, value, bold, highlightColor, mono }: any) => (
  <div className="flex justify-between items-center gap-4">
    <span className="text-slate-500 shrink-0">{label}</span>
    <span className={`
        text-right truncate
        ${bold ? "font-bold" : "font-medium"} 
        ${highlightColor ? highlightColor : "text-gk-dark"}
        ${mono ? "font-mono text-xs" : ""}
    `}>
        {value}
    </span>
  </div>
);
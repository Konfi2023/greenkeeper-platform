import { useState } from "react";
import Head from "next/head";
import { GetStaticPropsContext } from 'next';
import { useLocalization } from "@/hooks/useLocalization";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useTransactionsListQuery } from "@/redux/api-slices/api";
import { api } from "@/services/api";
import { ENDPOINTS } from "@/services/urls";
import { getDate } from "@/utils/dateFormat";
import { Button } from "@/components/ui/button";
import { Download, FileText, Loader2, CheckCircle2, Copy } from "lucide-react";
import { enqueueSnackbar } from "notistack";
import FileSaver from "file-saver";

export default function InvoicesPage() {
  const { t } = useLocalization();
  
  const { data, isLoading } = useTransactionsListQuery({});
  
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  // Filter: Nur Aufladungen (Typ 1)
  const invoices = data?.transactions?.filter((tx: any) => tx.type === 1) || [];

  const handleDownload = async (transaction: any) => {
    // Falls keine Payment-ID da ist, können wir nichts laden
    if (!transaction.buyPayment?._id) {
        enqueueSnackbar("Keine Rechnungsdaten verfügbar", { variant: "error" });
        return;
    }

    setDownloadingId(transaction._id);
    try {
      // WEG A: Backend-Proxy Call
      const response = await api.post(
        ENDPOINTS.transactions.syncInvoice,
        { buyPaymentId: transaction.buyPayment._id },
        { responseType: "blob" } // Wichtig für PDF
      );
      
      const fileName = `Rechnung_${getDate(transaction.createdAt, "dot")}.pdf`;
      FileSaver.saveAs(response.data, fileName);
      enqueueSnackbar("Download erfolgreich", { variant: "success" });
    } catch (e) {
      console.error(e);
      enqueueSnackbar("Fehler beim Download", { variant: "error" });
    } finally {
      setDownloadingId(null);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    enqueueSnackbar("Nummer kopiert", { variant: "success" });
  };

  return (
    <DashboardLayout>
      <Head><title>{t("Invoices.title")} | Greenkeeper</title></Head>

      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gk-dark">
            {t("Invoices.title")}
          </h1>
          <p className="text-slate-500 mt-2">
            {t("Invoices.subtitle")}
          </p>
        </div>

        <div className="bg-white border border-slate-100 rounded-3xl shadow-sm overflow-hidden">
          {isLoading ? (
             <div className="p-20 flex justify-center"><Loader2 className="animate-spin text-gk-primary" /></div>
          ) : invoices.length === 0 ? (
             <div className="p-16 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-300">
                    <FileText className="w-8 h-8" />
                </div>
                <p className="text-slate-500 font-bold">{t("Invoices.no_invoices")}</p>
             </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase text-xs font-bold tracking-wider">
                  <tr>
                    <th className="px-6 py-4">{t("Invoices.col_date")}</th>
                    <th className="px-6 py-4">{t("Invoices.col_number")}</th>
                    <th className="px-6 py-4 text-right">{t("Invoices.col_amount")}</th>
                    <th className="px-6 py-4">{t("Invoices.col_status")}</th>
                    <th className="px-6 py-4 text-right">{t("Invoices.col_action")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {invoices.map((invoice: any) => {
                    // Logik für die Rechnungsnummer:
                    // 1. Priorität: Echtes Feld 'invoiceNumber' vom Backend (falls vorhanden)
                    // 2. Priorität: Die ID des Payment-Objekts
                    // 3. Fallback: Die Transaktions-ID
                    const invoiceNum = invoice.buyPayment?.invoiceNumber || invoice.buyPayment?._id || invoice._id;

                    return (
                        <tr key={invoice._id} className="hover:bg-slate-50/50 transition-colors group">
                          <td className="px-6 py-4 font-medium text-gk-dark">
                            {getDate(invoice.createdAt, "dot")}
                          </td>
                          
                          {/* Rechnungsnummer (Vollständig & Kopierbar) */}
                          <td className="px-6 py-4">
                            <div 
                                className="flex items-center gap-2 group/copy cursor-pointer w-fit" 
                                onClick={() => copyToClipboard(invoiceNum)}
                                title="Klicken zum Kopieren"
                            >
                                <span className="font-mono text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded border border-slate-200">
                                    {invoiceNum}
                                </span>
                                <Copy className="w-3 h-3 text-slate-300 group-hover/copy:text-gk-primary transition-colors" />
                            </div>
                          </td>

                          <td className="px-6 py-4 text-right font-bold text-gk-dark">
                            {(invoice.buyPayment?.paidAmount || 0).toFixed(2)} €
                          </td>
                          
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 border border-green-200">
                                <CheckCircle2 className="w-3 h-3" /> {t("Invoices.status_paid")}
                            </span>
                          </td>
                          
                          <td className="px-6 py-4 text-right">
                            <Button 
                                size="sm" 
                                variant="outline" 
                                onClick={() => handleDownload(invoice)}
                                disabled={downloadingId === invoice._id}
                                className="bg-white hover:bg-slate-100 border-slate-200 text-slate-600 font-medium"
                            >
                                {downloadingId === invoice._id ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <>
                                        <Download className="w-4 h-4 mr-2" />
                                        {t("Invoices.download")}
                                    </>
                                )}
                            </Button>
                          </td>
                        </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  return {
    props: {
      messages: (await import(`../../../locales/${locale}.json`)).default
    }
  };
}
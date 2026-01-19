import Head from "next/head";
import { GetStaticPropsContext } from 'next';
import { useLocalization } from "@/hooks/useLocalization";
import { useRouter } from "next/router";
import { usePaymentDetailQuery } from "@/redux/api-slices/api";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { enqueueSnackbar } from "notistack";

export default function PaymentSuccessPage() {
  const { t } = useLocalization();
  const { query, isReady } = useRouter();
  const { hash } = query;

  // API Abfrage für Details (nur wenn Hash da ist)
  const { data, isLoading, isError } = usePaymentDetailQuery({ hash }, { skip: !hash });

  // Optional: Summe berechnen, falls API Daten liefert
  const gftArray = data?.payment?.orderInfo?.basket?.map((item: any) => item.gft) || [];
  const gftSum = gftArray.reduce((a: number, b: number) => a + b, 0);

  useEffect(() => {
    if (isReady && !hash) {
        // Fallback, falls jemand die Seite ohne Hash aufruft
        enqueueSnackbar("Keine Zahlungsdaten gefunden.", { variant: "warning" });
    }
  }, [isReady, hash]);

  return (
    <>
      <Head>
        <title>Zahlung erfolgreich | Greenkeeper</title>
      </Head>

      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="bg-white p-10 rounded-3xl shadow-clean border border-slate-100 max-w-lg w-full text-center">
          
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-gk-primary" />
          </div>

          <h1 className="text-3xl font-extrabold text-gk-dark mb-4">
            Vielen Dank!
          </h1>

          {isLoading ? (
             <div className="flex justify-center py-4"><Loader2 className="animate-spin text-gk-primary"/></div>
          ) : isError ? (
             <p className="text-slate-500 mb-8">
               Deine Zahlung war erfolgreich, aber wir konnten die Details gerade nicht laden.
               Keine Sorge, deine Token sind sicher.
             </p>
          ) : (
             <p className="text-slate-500 mb-8">
               Du hast erfolgreich <strong>{gftSum} GFT</strong> erworben. 
               <br />
               Dein Wald freut sich! 🌳
             </p>
          )}

          <div className="flex flex-col gap-3">
             <Link href="/dashboard">
                <Button className="w-full py-6 text-lg bg-gk-dark hover:bg-gk-dark/90 text-white shadow-lg">
                   Zum Dashboard <ArrowRight className="ml-2 w-5 h-5"/>
                </Button>
             </Link>
             <Link href="/dashboard/charge">
                <Button variant="ghost" className="w-full text-slate-400 hover:text-gk-dark">
                   Weitere Token kaufen
                </Button>
             </Link>
          </div>

        </div>
      </div>
    </>
  );
}

// WICHTIG für i18n
export async function getStaticProps({ locale }: GetStaticPropsContext) {
  return {
    props: {
      messages: (await import(`../../../locales/${locale}.json`)).default
    }
  };
}
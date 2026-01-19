import Head from "next/head";
import { GetStaticPropsContext } from 'next';
import { Button } from "@/components/ui/button";
import { XCircle, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function PaymentFailedPage() {
  return (
    <>
      <Head>
        <title>Zahlung fehlgeschlagen | Greenkeeper</title>
      </Head>

      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="bg-white p-10 rounded-3xl shadow-clean border border-slate-100 max-w-lg w-full text-center">
          
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <XCircle className="w-10 h-10 text-red-500" />
          </div>

          <h1 className="text-3xl font-extrabold text-gk-dark mb-4">
            Hoppla!
          </h1>

          <p className="text-slate-500 mb-8">
            Die Zahlung konnte nicht verarbeitet werden. Es wurde nichts abgebucht.
            Bitte versuche es erneut oder wähle eine andere Zahlungsmethode.
          </p>

          <Link href="/dashboard/charge">
            <Button className="w-full py-6 text-lg bg-gk-dark hover:bg-gk-dark/90 text-white shadow-lg">
               <RefreshCw className="ml-2 w-5 h-5 mr-2"/> Erneute versuchen
            </Button>
          </Link>

          <div className="mt-4">
             <Link href="/dashboard">
                <span className="text-sm font-bold text-slate-400 hover:text-gk-dark cursor-pointer">
                    Abbrechen und zurück zum Dashboard
                </span>
             </Link>
          </div>

        </div>
      </div>
    </>
  );
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  return {
    props: {
      messages: (await import(`../../../locales/${locale}.json`)).default
    }
  };
}
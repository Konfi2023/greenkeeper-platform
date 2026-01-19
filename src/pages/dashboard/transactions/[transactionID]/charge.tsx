import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { GetServerSidePropsContext } from 'next';
import { useLocalization } from "@/hooks/useLocalization";
import { useGetTransactionQuery, useProductListQuery } from "@/redux/api-slices/api";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { TransactionDetailCard } from "@/components/common/Cards/TransactionCard/TransactionDetailCard";
import { TransactionStickyCard } from "@/components/common/Cards/TransactionCard/TransactionStickyCard";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function ChargeTransactionPage() {
  const router = useRouter();
  const { transactionID } = router.query;
  const { t } = useLocalization();

  const { data: transactionData, isLoading: isTxLoading } = useGetTransactionQuery(
    { transactionId: transactionID },
    { skip: !transactionID }
  );
  
  const { data: products, isLoading: isProdLoading } = useProductListQuery({});

  const isLoading = isTxLoading || isProdLoading;
  const transaction = transactionData?.transaction;

  const mappedProducts = transaction?.virtualGFTs && products?.products
    ? Object.entries(transaction.virtualGFTs).map(([id, amount]: [string, any]) => {
        const prod = products.products.find((p: any) => p._id === id);
        return {
          ...prod,
          gft: amount,
          name: prod?.name || "Unbekannt",
        };
      })
    : [];

  if (isLoading) return (
      <DashboardLayout>
          <div className="flex justify-center py-20"><Loader2 className="animate-spin text-gk-primary w-10 h-10" /></div>
      </DashboardLayout>
  );

  if (!transaction) return <DashboardLayout><div>Transaktion nicht gefunden.</div></DashboardLayout>;

  return (
    <DashboardLayout>
      <Head><title>Aufladung Details | Greenkeeper</title></Head>

      <div className="max-w-[1200px] mx-auto">
        <div className="mb-8">
            <Link href="/dashboard/transactions" className="inline-flex items-center text-sm font-bold text-slate-400 hover:text-gk-primary transition-colors mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" /> {t("transactions_detail_back")}
            </Link>
            <h1 className="text-3xl font-extrabold text-gk-dark">
                {t("transactions_detail_charge_detail")}
            </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-1 flex flex-col gap-4 w-full">
                {mappedProducts.map((product: any) => (
                    <TransactionDetailCard
                        key={product._id}
                        project={product}
                        type={transaction.type}
                        // Bei Aufladung gibt es meist keine Indizes, aber falls doch:
                        indexes={transactionData?.indexes}
                    />
                ))}
            </div>

            <div className="w-full lg:w-80 shrink-0">
                <TransactionStickyCard 
                    transaction={transaction} 
                    products={mappedProducts} 
                    gftPrice={products?.gftPrice || 0}
                />
            </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export async function getServerSideProps({ locale }: GetServerSidePropsContext) {
  return {
    props: {
      messages: (await import(`../../../../locales/${locale}.json`)).default
    }
  };
}
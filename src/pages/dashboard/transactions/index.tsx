import Head from "next/head";
import { GetStaticPropsContext } from 'next';
import { useLocalization } from "@/hooks/useLocalization";
import { useTransactionsListQuery } from "@/redux/api-slices/api";
import { TransactionCard } from "@/components/common/Cards/TransactionCard";
import { Skeleton } from "@/components/kit/Skeleton";
import Image from "next/image";
import { DashboardLayout } from "@/components/layout/DashboardLayout"; // <--- Layout nutzen

export default function TransactionsListPage() {
  const { t } = useLocalization();
  const { data, isLoading } = useTransactionsListQuery({});

  return (
    <DashboardLayout>
      <Head>
        <title>{t("transactions_page_title") || "Transaktionen"} | Greenkeeper</title>
      </Head>

      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gk-dark">
            {t("transactions_page_title") || "Transaktionen"}
          </h1>
          <p className="text-slate-500 mt-2">
            {t("transactions_subheader")}Historie aller Käufe und Kompensationen.
          </p>
        </div>

        {isLoading ? (
          <div className="flex flex-col gap-4">
            <Skeleton height="100px" />
            <Skeleton height="100px" />
            <Skeleton height="100px" />
          </div>
        ) : data?.transactions?.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-slate-100 border-dashed">
            <Image
              src={"/assets/illustrations/PaperIllustration.svg"}
              alt={"nothing-found"}
              width={183}
              height={122}
              className="opacity-50 grayscale"
            />
            <p className="text-slate-400 font-bold mt-4">
              {t("nothing_found") || "Keine Transaktionen gefunden"}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {data?.transactions?.map((transaction: any) => (
              <TransactionCard key={transaction._id} data={transaction} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

// WICHTIG: Translations laden
export async function getStaticProps({ locale }: GetStaticPropsContext) {
  return {
    props: {
      messages: (await import(`../../../locales/${locale}.json`)).default
    }
  };
}
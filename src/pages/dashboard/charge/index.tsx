import Head from "next/head";
import Link from "next/link";
import { GetStaticPropsContext } from 'next';
import { useLocalization } from "@/hooks/useLocalization";
import { useState, useContext } from "react";
// import { useRouter } from "next/router"; // Nicht verwendet, kann entfernt werden wenn nicht benötigt
import { useProductListQuery, useBuyGftMutation, useGetProfileQuery } from "@/redux/api-slices/api";
import { ChargeContext } from "@/providers/ChargeContext";
import { ChargeCart } from "@/components/common/Cards/ChargeCard/ChargeCart";
import { ChargeProjectCard } from "@/components/common/Cards/ChargeProjectCard";
import { MapView } from "@/components/common/Cards/ChargeCard/MapView";
import { Loader2, LayoutGrid, List as ListIcon, Map as MapIcon, ArrowLeft } from "lucide-react";
import { enqueueSnackbar } from "notistack";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

export default function ChargePage() {
  const { t } = useLocalization();
  const { basket } = useContext(ChargeContext);
  const [viewMode, setViewMode] = useState<"grid" | "list" | "map">("grid");
  
  const { data: profile } = useGetProfileQuery({});
  const { data: products, isLoading } = useProductListQuery({});
  const [buyGft, { isLoading: isBuying }] = useBuyGftMutation();

  const gftPrice = products?.gftPrice || 0;
  const isUserGerman = profile?.profile?.user?.country?.names?.en === "Germany";

  const productsList = products?.products.map((product: any) => ({
    ...product,
    availableGft: profile?.profile?.wallet?.virtualGFTs?.[product._id] || 0,
  })) || [];

  async function handleSubmit() {
    try {
      const body = {
        basket: basket.map(({ gft, product }) => ({ gft, product: product._id })),
      };
      
      const response = await buyGft(body).unwrap();
      
      // I18N: String ersetzt durch Translation Key
      enqueueSnackbar(t("charge_redirect_payment"), { variant: "success" });
      
      // Weiterleitung zur URL, die das Backend liefert (Stripe)
      setTimeout(() => { 
          window.location.href = response.url; 
      }, 1000);

    } catch (e) {
      console.error(e);
      // I18N: String ersetzt durch Translation Key
      enqueueSnackbar(t("charge_error_start"), { variant: "error" });
    }
  }

  return (
    <DashboardLayout>
      <Head>
        <title>{t("charge_page_title")} | Greenkeeper</title>
      </Head>

      <div className="w-full max-w-[1600px] mx-auto px-6 py-10 pb-40"> 
        
        {/* --- NAVIGATION: ZURÜCK --- */}
        <div className="mb-6">
          <Link 
            href="/dashboard" 
            className="inline-flex items-center text-sm font-bold text-slate-400 hover:text-gk-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {/* I18N: Fallback String entfernt */}
            {t("back_to_dashboard")}
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
            
            {/* LINKER HAUPTBEREICH */}
            <div className="flex-1 w-full">
                {/* HEADER & TOGGLES */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-gk-dark">
                          {t("charge_page_title")}
                        </h1>
                        <p className="text-slate-500 mt-2 text-lg">
                          {t("charge_page_subtitle")}
                        </p>
                    </div>

                    {/* VIEW TOGGLE */}
                    <div className="flex bg-slate-100 p-1 rounded-xl shrink-0">
                        <button 
                            onClick={() => setViewMode("grid")} 
                            className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-gk-dark' : 'text-slate-400 hover:text-slate-600'}`}
                            title={t("view_grid")}
                        >
                            <LayoutGrid className="w-5 h-5" />
                        </button>
                        <button 
                            onClick={() => setViewMode("list")} 
                            className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-gk-dark' : 'text-slate-400 hover:text-slate-600'}`}
                            title={t("view_list")}
                        >
                            <ListIcon className="w-5 h-5" />
                        </button>
                        <button 
                            onClick={() => setViewMode("map")} 
                            className={`p-2 rounded-lg transition-all ${viewMode === 'map' ? 'bg-white shadow-sm text-gk-dark' : 'text-slate-400 hover:text-slate-600'}`}
                            title={t("view_map")}
                        >
                            <MapIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* CONTENT AREA */}
                {isLoading ? (
                    <div className="flex justify-center py-32">
                        <Loader2 className="animate-spin w-12 h-12 text-gk-primary"/>
                    </div>
                ) : viewMode === 'map' ? (
                    <MapView products={productsList} />
                ) : (
                    <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "flex flex-col gap-4"}>
                        {productsList.map((product: any) => (
                            <ChargeProjectCard
                                key={product._id}
                                product={product}
                                layout={viewMode}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* RECHTE SIDEBAR (WARENKORB) */}
            <div className="w-full lg:w-[380px] shrink-0">
                <ChargeCart 
                    onSubmit={handleSubmit}
                    loading={isBuying}
                    gftPrice={gftPrice}
                    isUserGerman={isUserGerman}
                />
            </div>

        </div>
      </div>
    </DashboardLayout>
  );
}

// WICHTIG: i18n Pfad angepasst für page depth (../../../)
export async function getStaticProps({ locale }: GetStaticPropsContext) {
  return {
    props: {
      // Stellen Sie sicher, dass der Pfad korrekt auf Ihre Ordnerstruktur zeigt
      messages: (await import(`../../../locales/${locale}.json`)).default
    }
  };
}
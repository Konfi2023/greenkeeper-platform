import Head from "next/head";
import { GetServerSidePropsContext } from 'next';
import { useState, useMemo } from "react";
import { useRouter } from "next/router";
import { useLocalization } from "@/hooks/useLocalization";
import { 
  useGetSingleProjectQuery, 
  useGetProfileQuery, 
  useProductListQuery,
  useUtilizeGftMutation,
  getMedia
} from "@/redux/api-slices/api";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Flame, TreeDeciduous, CalendarDays, Factory, Leaf, MapPin } from "lucide-react";
import { enqueueSnackbar } from "notistack";
import Link from "next/link";
import { Counter } from "@/components/common/Counter";
import Image from "next/image";
import { getDate } from "@/utils/dateFormat";
import { CompensationConfirmModal } from "@/components/common/ProjectModal/CompensationConfirmModal";

export default function CompensationPage() {
  const { t } = useLocalization();
  const router = useRouter();
  const { projectId } = router.query;

  // --- STATES ---
  const [selection, setSelection] = useState<Record<string, number>>({});
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  // --- API DATA ---
  const { data: projectData, isLoading: isProjectLoading } = useGetSingleProjectQuery({ _id: projectId }, { skip: !projectId });
  const { data: profile, isLoading: isProfileLoading } = useGetProfileQuery({});
  const { data: productsData, isLoading: isProductsLoading } = useProductListQuery({});
  const [utilizeGft, { isLoading: isBurning }] = useUtilizeGftMutation();

  // --- LOGIC ---
  const project = projectData?.project;
  
  const co2Total = project?.co2 || 0;
  const co2Compensated = Math.abs(project?.co2Compensation || 0);
  const remainingNeeded = Math.max(0, co2Total - co2Compensated);
  const progressPercent = co2Total > 0 ? Math.min(100, (co2Compensated / co2Total) * 100) : 0;

  const userWallet = profile?.profile?.wallet?.virtualGFTs || {};
  
  // Filter: Nur Produkte, die der User besitzt
  const inventory = useMemo(() => {
    if (!productsData?.products) return [];
    return productsData.products
      .map((product: any) => ({
        ...product,
        userOwned: userWallet[product._id] || 0
      }))
      .filter((p: any) => p.userOwned > 0);
  }, [productsData, userWallet]);

  const selectedTotal = Object.values(selection).reduce((a, b) => a + b, 0);
  const newProgressPercent = co2Total > 0 ? Math.min(100, ((co2Compensated + selectedTotal) / co2Total) * 100) : 0;

  // --- HANDLERS ---
  const handleUpdateSelection = (productId: string, newValue: number, maxOwned: number) => {
    if (newValue > maxOwned) return;
    const oldValue = selection[productId] || 0;
    const diff = newValue - oldValue;
    
    if (selectedTotal + diff > remainingNeeded) {
        enqueueSnackbar(`Maximal noch ${remainingNeeded} Tonnen nötig!`, { variant: "warning" });
        return;
    }
    setSelection(prev => {
        const next = { ...prev, [productId]: newValue };
        if (newValue <= 0) delete next[productId];
        return next;
    });
  };

  // Öffnet erst das Modal
  const handlePreSubmit = () => {
    setIsConfirmOpen(true);
  };

  // Wird vom Modal aufgerufen
  const handleSubmit = async () => {
    try {
      const usingArray = Object.entries(selection).map(([prodId, amount]) => ({
         product: prodId,
         gft: amount
      }));

      const body = {
        project: projectId as string,
        using: usingArray
      };
      
      await utilizeGft(body).unwrap();
      
      setIsConfirmOpen(false);
      enqueueSnackbar(t("compensation_success_redirect"), { variant: "success" });
      router.push(`/dashboard`);
      
    } catch (e: any) {
      console.error(e);
      setIsConfirmOpen(false);
      enqueueSnackbar(t("project_create_failed"), { variant: "error" });
    }
  };

  const isLoading = isProjectLoading || isProfileLoading || isProductsLoading;

  if (isLoading) return <div className="flex justify-center py-40 text-gk-primary">Laden...</div>;
  if (!project) return <div className="text-center py-20">Projekt nicht gefunden.</div>;

  return (
    <>
      <Head>
        <title>Kompensieren | Greenkeeper</title>
      </Head>

      <div className="w-full max-w-[1200px] mx-auto px-6 py-10 pb-40">
        
        {/* BACK LINK */}
        <div className="mb-8">
          <Link href="/dashboard" className="inline-flex items-center text-sm font-bold text-slate-400 hover:text-gk-primary transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Zurück zum Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* --- LINKE SPALTE: PROJEKT STATUS --- */}
            {/* FIX: 'sticky' nur noch auf Large Screens (lg:) anwenden, sonst 'static' */}
            <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
                
                {/* 1. Projekt Infos */}
                <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-clean overflow-hidden">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                             <h2 className="text-2xl font-extrabold text-gk-dark leading-tight">{project.name}</h2>
                             <div className="flex items-center gap-2 text-xs text-slate-400 mt-2 font-medium">
                                <CalendarDays className="w-4 h-4" />
                                <span>Erstellt: {getDate(project.createdAt || "")}</span>
                             </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${remainingNeeded === 0 ? 'bg-green-100 text-green-700' : 'bg-orange-50 text-orange-600'}`}>
                            {remainingNeeded === 0 ? "Erledigt" : "Offen"}
                        </div>
                    </div>

                    <p className="text-slate-500 text-sm leading-relaxed mb-6">
                        {project.description || "Keine Beschreibung verfügbar."}
                    </p>

                    <div className="flex gap-4 border-t border-slate-100 pt-4">
                         <div className="flex-1">
                             <span className="text-xs text-slate-400 font-bold uppercase flex items-center gap-1 mb-1">
                                <Factory className="w-3 h-3" /> Emission
                             </span>
                             <span className="text-xl font-extrabold text-slate-700">{co2Total} t</span>
                         </div>
                         <div className="w-px bg-slate-100" />
                         <div className="flex-1">
                             <span className="text-xs text-slate-400 font-bold uppercase flex items-center gap-1 mb-1">
                                <Leaf className="w-3 h-3" /> Bereits Komp.
                             </span>
                             <span className="text-xl font-extrabold text-gk-primary">{co2Compensated} t</span>
                         </div>
                    </div>
                </div>

                {/* 2. Fortschrittsanzeige */}
                <div className="bg-white rounded-3xl p-6 border border-orange-100 shadow-clean relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                    
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wide relative z-10">Zielerreichung</span>
                    
                    <div className="flex items-end justify-between mt-1 relative z-10 mb-4">
                        <span className="text-3xl font-extrabold text-gk-dark">
                            {Math.round(newProgressPercent)}%
                        </span>
                        <span className="text-sm font-bold text-orange-500 mb-1">
                           Noch {remainingNeeded - selectedTotal} t offen
                        </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden relative">
                        <div 
                            className="bg-gk-primary h-full absolute left-0 top-0 transition-all duration-700" 
                            style={{ width: `${progressPercent}%` }}
                        />
                        <div 
                            className="bg-orange-400 h-full absolute top-0 transition-all duration-300 opacity-70" 
                            style={{ left: `${progressPercent}%`, width: `${((selectedTotal) / co2Total) * 100}%` }}
                        />
                    </div>
                    {selectedTotal > 0 && (
                        <p className="text-xs text-orange-500 mt-2 font-medium text-center">
                            + {selectedTotal} Tonnen durch aktuelle Auswahl
                        </p>
                    )}
                </div>
            </div>

            {/* --- RECHTE SPALTE: INVENTAR --- */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-100 shadow-clean">
                <h3 className="text-xl font-bold text-gk-dark mb-2 flex items-center gap-2">
                    <TreeDeciduous className="w-6 h-6 text-gk-primary" />
                    Deine GFT auswählen
                </h3>
                <p className="text-slate-500 text-sm mb-8">
                    Wähle aus deinen Beständen, welche Token du unwiderruflich für dieses Projekt stilllegen möchtest.
                </p>

                {inventory.length === 0 ? (
                    <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                        <p className="text-slate-500 mb-4">Du hast keine GFT in deinem Bestand.</p>
                        <Link href="/dashboard/charge">
                            <Button className="bg-gk-dark text-white">Jetzt GFT aufladen</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col gap-4">
                        {inventory.map((item: any) => {
                            const current = selection[item._id] || 0;
                            const isSelected = current > 0;
                            return (
                                <div key={item._id} className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${isSelected ? 'border-orange-200 bg-orange-50/30' : 'border-slate-100 bg-white hover:border-slate-200'}`}>
                                    
                                    <div className="flex items-center gap-4 mb-4 sm:mb-0">
                                        <div className="w-14 h-14 rounded-xl overflow-hidden relative bg-slate-200 shadow-sm shrink-0">
                                            <Image src={getMedia(item.image?.hash || "")} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-gk-dark text-lg">{item.name}</p>
                                            <p className="text-xs text-slate-500 flex items-center gap-1">
                                                <MapPin className="w-3 h-3" /> {item.location}
                                            </p>
                                            <p className="text-xs text-gk-primary font-bold mt-1">Verfügbar: {item.userOwned} GFT</p>
                                        </div>
                                    </div>

                                    <div className="flex justify-end">
                                        <Counter 
                                            counter={current}
                                            onIncrease={() => handleUpdateSelection(item._id, current + 1, item.userOwned)}
                                            onDecrease={() => handleUpdateSelection(item._id, current - 1, item.userOwned)}
                                            onChange={() => {}} 
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* FOOTER ACTION */}
                <div className="mt-10 pt-6 border-t border-slate-100">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                        <div className="text-left">
                            <p className="text-sm text-slate-400 uppercase font-bold mb-1">Summe ausgewählt</p>
                            <p className="text-3xl font-extrabold text-gk-dark">{selectedTotal} <span className="text-lg text-slate-400">GFT</span></p>
                        </div>

                        <Button 
                            onClick={handlePreSubmit} 
                            disabled={selectedTotal === 0 || isBurning}
                            className={`w-full sm:w-auto px-8 py-7 text-lg rounded-xl font-bold shadow-lg transition-all ${selectedTotal > 0 ? 'bg-gk-dark hover:bg-gk-dark/90 text-white hover:scale-105' : 'bg-slate-200 text-slate-400'}`}
                        >
                            {isBurning ? (
                                <>Verarbeite...</>
                            ) : (
                                <>
                                    <Flame className={`w-5 h-5 mr-2 ${selectedTotal > 0 ? 'text-orange-400 animate-pulse' : ''}`} /> 
                                    {t("compensation_action_burn")}
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <CompensationConfirmModal 
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleSubmit}
        amount={selectedTotal}
        isLoading={isBurning}
      />
    </>
  );
}

export async function getServerSideProps({ locale }: GetServerSidePropsContext) {
  return {
    props: {
      messages: (await import(`../../../locales/${locale}.json`)).default
    }
  };
}
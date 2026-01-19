import { useState, useEffect, useMemo } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { GetStaticPropsContext } from 'next';
import { useLocalization } from "@/hooks/useLocalization";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { 
  useMyProjectsQuery, 
  useGetProfileQuery, 
  useTransactionsListQuery,
  useProductListQuery 
} from "@/redux/api-slices/api";
import { Button } from "@/components/ui/button";
import { 
  Share2, 
  Images, 
  FileText, 
  BadgeCheck, 
  Trees,
  TreePine
} from "lucide-react";
import { ProjectSelector } from "@/components/features/marketing/ProjectSelector";
import { ProjectHeader } from "@/components/features/marketing/ProjectHeader";
import { SealTab } from "@/components/features/marketing/tabs/SealTab";
import { SocialTab } from "@/components/features/marketing/tabs/SocialTab";
import { TextTab } from "@/components/features/marketing/tabs/TextTab";
import { GalleryTab } from "@/components/features/marketing/tabs/GalleryTab";
import { useSanityProject } from "@/hooks/useSanityProject";
import { urlFor } from "@/lib/sanity";

const TabButton = ({ active, onClick, icon: Icon, label }: any) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-all font-bold text-sm ${
      active
        ? "border-gk-primary text-gk-primary bg-green-50"
        : "border-transparent text-slate-500 hover:text-gk-dark hover:bg-slate-50"
    }`}
  >
    <Icon className={`w-4 h-4 ${active ? "text-gk-primary" : "text-slate-400"}`} />
    {label}
  </button>
);

export default function MarketingHubPage() {
  const { t } = useLocalization();
  const router = useRouter();
  const { projectId } = router.query;

  // 1. Daten laden
  const { data: myProjects, isLoading: isProjectsLoading } = useMyProjectsQuery({});
  const { data: profile } = useGetProfileQuery({});
  const { data: transactionsData } = useTransactionsListQuery({}); 
  const { data: productsData } = useProductListQuery({});

  // States
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedForestId, setSelectedForestId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"social" | "gallery" | "text" | "seal">("social");

  // FIX 1: useMemo nutzen, damit das Array nicht bei jedem Render eine neue Referenz bekommt.
  // Das verhindert Endlosschleifen im useEffect.
  const compensatedProjects = useMemo(() => {
    return myProjects?.projects?.filter((p: any) => {
        return Math.abs(p.co2Compensation) >= p.co2;
    }) || [];
  }, [myProjects]);

  const activeProject = useMemo(() => {
      return compensatedProjects.find((p: any) => p._id === selectedProjectId);
  }, [compensatedProjects, selectedProjectId]);

  const companyLogo = profile?.profile?.user?.companyLogo;
  const companyName = profile?.profile?.user?.company || "";

  // --- LOGIK: Alle beteiligten Wald-IDs finden ---
  const availableForestIds = useMemo(() => {
    if (!activeProject || !transactionsData?.transactions) return [];

    const relatedTxs = transactionsData.transactions.filter((tx: any) => {
        return tx.type === 2 && tx.project?._id === activeProject._id;
    });

    const ids = new Set<string>();

    relatedTxs.forEach((tx: any) => {
        if (tx.virtualGFTs) {
            Object.keys(tx.virtualGFTs).forEach(id => ids.add(id));
        }
    });

    return Array.from(ids);
  }, [activeProject, transactionsData]);

  // --- EFFEKT: Standardmäßig ersten Wald auswählen ---
  useEffect(() => {
      if (availableForestIds.length > 0) {
          if (!selectedForestId || !availableForestIds.includes(selectedForestId)) {
              setSelectedForestId(availableForestIds[0]);
          }
      } else {
          setSelectedForestId(null);
      }
  }, [availableForestIds, selectedProjectId]); // selectedForestId aus Dep. entfernt um Loop zu meiden

  // --- DATEN FÜR AUSGEWÄHLTEN WALD LADEN ---
  const { sanityData } = useSanityProject(selectedForestId);
  
  const selectedForestProduct = useMemo(() => {
      if (!selectedForestId || !productsData?.products) return null;
      return productsData.products.find((p: any) => p._id === selectedForestId);
  }, [selectedForestId, productsData]);

  const availableForests = useMemo(() => {
      if (!productsData?.products) return [];
      return productsData.products.filter((p: any) => availableForestIds.includes(p._id));
  }, [availableForestIds, productsData]);

  // --- DATEN ZUSAMMENFÜHREN ---
  const mergedProject = useMemo(() => {
      if (!activeProject) return null;
      
      return {
        ...activeProject,
        // Name
        forestName: sanityData?.title || selectedForestProduct?.name || activeProject.name,
        // Bild
        image: sanityData?.mainImage 
            ? { hash: urlFor(sanityData.mainImage).url() } 
            : (selectedForestProduct?.image || activeProject.image),
        // Ort
        location: selectedForestProduct?.location || activeProject.location,
        // Galerie
        galleryImages: sanityData?.gallery 
            ? sanityData.gallery.map((img: any) => ({ hash: urlFor(img).url() }))
            : (selectedForestProduct?.gallery || activeProject.galleryImages || [])
      };
  }, [activeProject, sanityData, selectedForestProduct]);

  // FIX 2: State-Management
  // Wenn der User ein Projekt klickt, updaten wir auch die URL (shallow), 
  // damit State und URL synchron bleiben.
  const handleSelectProject = (id: string) => {
      setSelectedProjectId(id);
      router.push(
          { pathname: router.pathname, query: { ...router.query, projectId: id } },
          undefined,
          { shallow: true }
      );
  };

  // Initialisierung aus URL
  useEffect(() => {
    // Nur ausführen, wenn wir Projekte haben
    if (compensatedProjects.length > 0) {
        if (projectId && typeof projectId === 'string') {
            // Prüfen ob die ID aus der URL gültig ist
            const valid = compensatedProjects.find((p: any) => p._id === projectId);
            if (valid && selectedProjectId !== projectId) {
                setSelectedProjectId(projectId);
            }
        } else if (!selectedProjectId) {
            // Fallback: Erstes Projekt wählen, wenn nichts gewählt ist
            setSelectedProjectId(compensatedProjects[0]._id);
        }
    }
  }, [projectId, compensatedProjects, selectedProjectId]); // Deps sicher dank useMemo oben

  if (isProjectsLoading) return <DashboardLayout><div className="p-10 text-center">Laden...</div></DashboardLayout>;

  return (
    <DashboardLayout>
      <Head><title>{t("Marketing.title")} | Greenkeeper</title></Head>

      <div className="flex flex-col gap-6 mb-8">
        
        {/* HEADER & PROJEKT SELECTOR */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
                <h1 className="text-3xl font-extrabold text-gk-dark">{t("Marketing.title")}</h1>
                <p className="text-slate-500 mt-2 text-lg">
                    {t("Marketing.subtitle")}
                </p>
            </div>

            {compensatedProjects.length > 0 && (
                <ProjectSelector 
                    projects={compensatedProjects} 
                    selectedId={selectedProjectId} 
                    onSelect={handleSelectProject} // <-- Nutzt jetzt den neuen Handler
                />
            )}
        </div>

        {/* --- WALD-AUSWAHL --- */}
        {availableForests.length > 0 && (
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-in slide-in-from-top-2">
                <div className="flex items-center gap-2 text-slate-500 text-sm font-bold uppercase tracking-wider shrink-0">
                    <TreePine className="w-4 h-4" />
                    {t("Marketing.selector_forest_source")}
                </div>
                
                <div className="flex flex-wrap gap-2">
                    {availableForests.map((forest: any) => (
                        <button
                            key={forest._id}
                            onClick={() => setSelectedForestId(forest._id)}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
                                selectedForestId === forest._id 
                                ? 'bg-white border-gk-primary text-gk-primary shadow-sm' 
                                : 'bg-transparent border-transparent text-slate-500 hover:bg-white hover:text-slate-700'
                            }`}
                        >
                            {forest.name}
                        </button>
                    ))}
                </div>
            </div>
        )}
      </div>

      {compensatedProjects.length === 0 ? (
        <div className="bg-white p-16 rounded-3xl text-center border border-slate-100 shadow-sm flex flex-col items-center">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
            <Trees className="w-10 h-10 text-slate-300" />
          </div>
          <h3 className="text-2xl font-bold text-gk-dark mb-3">{t("Marketing.no_projects_title")}</h3>
          <p className="text-slate-500 mb-8 max-w-lg text-lg">
            {t("Marketing.no_projects_desc")}
          </p>
          <Button onClick={() => router.push("/dashboard")} className="bg-gk-dark text-white hover:bg-gk-dark/90 px-8 py-6 text-lg">
            {t("Marketing.to_projects")}
          </Button>
        </div>
      ) : (
        <div className="w-full">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-clean min-h-[600px] overflow-hidden">
            {mergedProject && (
              <>
                <ProjectHeader project={mergedProject} />

                <div className="flex border-b border-slate-100 px-2 overflow-x-auto">
                  <TabButton active={activeTab === 'social'} onClick={() => setActiveTab('social')} icon={Share2} label={t("Marketing.tab_social")} />
                  <TabButton active={activeTab === 'gallery'} onClick={() => setActiveTab('gallery')} icon={Images} label={t("Marketing.tab_gallery")} />
                  <TabButton active={activeTab === 'text'} onClick={() => setActiveTab('text')} icon={FileText} label={t("Marketing.tab_text")} />
                  <TabButton active={activeTab === 'seal'} onClick={() => setActiveTab('seal')} icon={BadgeCheck} label={t("Marketing.tab_seal")} />
                </div>

                <div className="p-8">
                  {activeTab === 'social' && <SocialTab project={mergedProject} companyLogo={companyLogo} />}
                  {activeTab === 'gallery' && <GalleryTab project={mergedProject} />}
                  {activeTab === 'text' && <TextTab project={mergedProject} companyName={companyName} />}
                  {activeTab === 'seal' && <SealTab project={mergedProject} />}
                </div>
              </>
            )}
          </div>
        </div>
      )}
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
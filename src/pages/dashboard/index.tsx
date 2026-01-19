import Head from "next/head";
import { GetStaticPropsContext } from 'next';
import { useState } from "react";
import { useRouter } from "next/router";
import { useLocalization } from "@/hooks/useLocalization";
import { 
  useGetProfileQuery, 
  useMyProjectsQuery, 
  useDeleteProjectMutation, 
  useUpdateMyProjectMutation 
} from "@/redux/api-slices/api";
import { WalletCard } from "@/components/common/Cards/WalletCard";
import { ProjectCard } from "@/components/common/Cards/ProjectCard";
import { ProjectModal, ProjectValuesTypes } from "@/components/common/ProjectModal";
import { ProjectDeleteModal } from "@/components/common/ProjectModal/ProjectDeleteModal";
import { Button } from "@/components/ui/button";
import { Plus, Loader2 } from "lucide-react";
import { enqueueSnackbar } from "notistack";
import { api } from "@/services/api";
import { ENDPOINTS } from "@/services/urls";
import FileSaver from "file-saver";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

// ... (DUMMY_PROJECTS bleiben gleich) ...
const DUMMY_PROJECTS = [
  {
    _id: "dummy-1",
    name: "Demo: Aufforstung Harz",
    description: "Dies ist ein Testprojekt, um den Zertifikats-Download zu simulieren.",
    co2: 10,
    co2Compensation: -10, 
    certificateBurnHash: "0x123456789fakehash", 
    createdAt: new Date().toISOString(),
  },
  {
    _id: "dummy-2",
    name: "Demo: Solarpark Süd",
    description: "Noch nicht vollständig kompensiert - hier erscheint nur 'GFT nutzen'.",
    co2: 50,
    co2Compensation: -5,
    certificateBurnHash: "",
    createdAt: new Date().toISOString(),
  }
];

export default function DashboardPage() {
  const { t } = useLocalization();
  const router = useRouter();
  
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectValuesTypes | null>(null);
  const [isEdit, setIsEdit] = useState(false);
  const [isCertLoading, setIsCertLoading] = useState(false);

  const { data: profile, isLoading: isProfileLoading } = useGetProfileQuery({});
  const { data: myProjects, isLoading: isProjectsLoading, refetch } = useMyProjectsQuery({});
  const [deleteProject, { isLoading: isDeleting }] = useDeleteProjectMutation();
  const [updateMyProject] = useUpdateMyProjectMutation();

  const walletBalance = profile?.profile?.wallet?.virtualGFT || 0;
  const spentToken = profile?.profile?.wallet?.virtualGFTsSpent 
    ? Object.values(profile.profile.wallet.virtualGFTsSpent).reduce((a: any, b: any) => a + b, 0)
    : 0;

  const allProjects = [
      ...(myProjects?.projects || []), 
      ...DUMMY_PROJECTS 
  ];

  // ... (HANDLERS bleiben gleich: handleCreateProject, handleEditClick, handleDeleteClick, etc.) ...
  const handleCreateProject = () => {
    setSelectedProject(null);
    setIsEdit(false);
    setIsProjectModalOpen(true);
  };

  const handleEditClick = (project: any) => {
    if (project._id.startsWith("dummy")) {
        enqueueSnackbar("Demo-Projekt", { variant: "info" });
        return;
    }
    setSelectedProject(project);
    setIsEdit(true);
    setIsProjectModalOpen(true);
  };

  const handleDeleteClick = (project: any) => {
     if (project._id.startsWith("dummy")) {
        enqueueSnackbar("Demo-Projekt", { variant: "info" });
        return;
    }
    setSelectedProject(project);
    setIsDeleteModalOpen(true);
  };

  const handleNavigateToUtilize = (projectId: string) => {
    if (projectId.startsWith("dummy")) return;
    router.push(`/dashboard/compensation/${projectId}`);
  };

  const handleCheckCertificate = async () => {
    try {
      await updateMyProject({}).unwrap();
      refetch();
      enqueueSnackbar("Status aktualisiert", { variant: "info" });
    } catch (e) {
      console.error(e);
      enqueueSnackbar("Fehler", { variant: "error" });
    }
  };

  const handleGetCertificate = async (project: any) => {
    if (project._id.startsWith("dummy")) {
        const blob = new Blob(["Demo PDF"], { type: "text/plain" });
        FileSaver.saveAs(blob, `Zertifikat_${project.name}.txt`);
        return;
    }
    setIsCertLoading(true);
    try {
      const fileName = project?.name || "Zertifikat";
      const body = { projectId: project._id, html: false };
      const response = await api.post(ENDPOINTS.project.certificate, body, {
        method: "POST",
        responseType: "blob", 
      });
      FileSaver.saveAs(response.data, `${fileName}.pdf`);
      enqueueSnackbar(t("project_create_success"), { variant: "success" }); // Generischer Erfolgstext
    } catch (error: any) {
      console.error(error);
      enqueueSnackbar("Fehler beim Download", { variant: "error" });
    } finally {
      setIsCertLoading(false);
    }
  };

  const confirmDelete = async () => {
    if (!selectedProject?._id) return;
    try {
      await deleteProject({ _id: selectedProject._id }).unwrap();
      enqueueSnackbar(t("project_create_success"), { variant: "success" }); // Generischer Text oder eigener Delete-Text
      setIsDeleteModalOpen(false);
      setSelectedProject(null);
    } catch (e) {
      enqueueSnackbar("Fehler", { variant: "error" });
    }
  };

  return (
    <DashboardLayout>
      <Head>
        <title>{t("Navigation.dashboard")} | Greenkeeper</title>
      </Head>
      
      <div className="flex flex-col gap-10">
        
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gk-dark">
            {t("dashboard_home_title")} {profile?.profile?.user?.name || "Gast"}
          </h1>
          {/* FIX: Übersetzung eingefügt */}
          <p className="text-slate-500 mt-2 text-lg">
            {t("dashboard_home_subtitle")}
          </p>
        </div>

        <div className="w-full">
           {isProfileLoading ? (
             <div className="h-40 bg-slate-100 animate-pulse rounded-3xl" />
           ) : (
             <WalletCard 
                availableToken={walletBalance} 
                spentToken={spentToken as number} 
                walletAddress="" 
             />
           )}
        </div>

        <div>
          <div className="flex flex-row justify-between items-center mb-6 px-1">
             <h2 className="text-2xl font-bold text-gk-dark">
                {t("dashboard_home_projects_title")}
             </h2>
             
             <button
                onClick={handleCreateProject} 
                className="w-[180px] group flex items-center justify-between bg-white border border-slate-200 hover:border-gk-primary hover:bg-green-50 text-slate-500 hover:text-gk-primary py-1.5 pl-4 pr-1.5 rounded-xl transition-all shadow-sm hover:shadow-md h-10"
             >
                {/* FIX: Übersetzung eingefügt */}
                <span className="text-sm font-bold">{t("dashboard_home_projects_create_action")}</span>
                <div className="w-7 h-7 rounded-lg bg-gk-primary text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    <Plus className="w-4 h-4" />
                </div>
             </button>
          </div>
          
          {isProjectsLoading ? (
             <div className="flex justify-center py-20"><Loader2 className="animate-spin text-gk-primary w-10 h-10" /></div>
          ) : allProjects.length === 0 ? (
             <div className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-100 border-dashed flex flex-col items-center gap-4">
               {/* FIX: Übersetzung eingefügt */}
               <p className="text-slate-500 text-lg">{t("dashboard_project_no_projects")}</p>
               <Button onClick={handleCreateProject} className="bg-gk-dark text-white hover:bg-gk-dark/90">
                 {t("create_first_project")}
               </Button>
             </div>
          ) : (
             <div className="grid grid-cols-1 gap-4">
                {allProjects.map((project: any) => {
                  const isCompensated = Math.abs(project.co2Compensation) >= project.co2;
                  const projectWithHash = {
                    ...project,
                    certificateBurnHash: isCompensated ? "force-show-button" : project.certificateBurnHash
                  };

                  return (
                    <ProjectCard 
                      key={project._id} 
                      project={projectWithHash} 
                      onDelete={() => handleDeleteClick(project)}
                      onEdit={() => handleEditClick(project)}
                      onUtilize={() => handleNavigateToUtilize(project._id)}
                      onCheckCert={handleCheckCertificate}
                      onDownloadCert={() => handleGetCertificate(project)}
                      isCertLoading={isCertLoading}
                    />
                  );
                })}
             </div>
          )}
        </div>
      </div>

      {isProjectModalOpen && (
        <ProjectModal 
          isOpen={isProjectModalOpen} 
          onClose={() => setIsProjectModalOpen(false)}
          isEdit={isEdit}
          project={selectedProject as ProjectValuesTypes}
        />
      )}
      {isDeleteModalOpen && selectedProject && (
        <ProjectDeleteModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onAccept={confirmDelete}
          isLoading={isDeleting}
          project={selectedProject as any} 
        />
      )}
    </DashboardLayout>
  );
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  return {
    props: {
      messages: (await import(`@/locales/${locale}.json`)).default
    }
  };
}
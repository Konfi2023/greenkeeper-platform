import { FC } from "react";
import { useLocalization } from "@/hooks/useLocalization";
import { CalendarDays, Factory, Leaf, Trash2, Pencil, Flame, Download, RefreshCw, Megaphone } from "lucide-react";
import { getDate } from "@/utils/dateFormat";
import { IProject } from "@/types/project.types";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/router";

interface ProjectCardProps {
  project: IProject;
  onDelete?: () => void;
  onEdit?: () => void;
  onUtilize?: () => void;
  onCheckCert?: () => void;
  onDownloadCert?: () => void;
  isCertLoading?: boolean;
}

export const ProjectCard: FC<ProjectCardProps> = (props) => {
  const { project, onDelete, onEdit, onUtilize, onCheckCert, onDownloadCert, isCertLoading } = props;
  const { t } = useLocalization();
  const router = useRouter();

  const co2 = project.co2 || 0;
  const compensation = Math.abs(project.co2Compensation || 0);
  
  const needsCompensation = co2 > compensation;
  const isFullyCompensated = compensation >= co2;
  const hasCertificate = !!project.certificateBurnHash;

  return (
    <div className="w-full bg-white rounded-2xl p-6 shadow-clean border border-slate-100 hover:shadow-soft transition-all duration-300">
      
      {/* --- HEADER ZEILE: Titel + Aktionen --- */}
      <div className="flex justify-between items-start mb-2">
        
        {/* Titel & Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 overflow-hidden">
          <h3 className="text-xl font-bold text-gk-dark truncate max-w-[300px]" title={project.name}>
            {project.name}
          </h3>
          
          <div className="shrink-0">
            {isFullyCompensated ? (
               <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700 border border-green-200">
                 {t("status_compensated")}
               </span>
            ) : (
               <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-600 border border-orange-100">
                 {t("status_open")}
               </span>
            )}
          </div>
        </div>

        {/* 
           AKTIONEN: Bearbeiten & Löschen
           LOGIK: Nur anzeigen, wenn das Projekt noch NICHT vollständig kompensiert ist.
           LAYOUT: Flexbox statt Absolute -> Kein Überlappen mehr.
        */}
        {!isFullyCompensated && (
          <div className="flex gap-1 shrink-0 ml-4">
            {onEdit && (
              <button 
                onClick={(e) => { e.stopPropagation(); onEdit(); }} 
                className="p-2 text-slate-400 hover:text-gk-primary hover:bg-slate-50 rounded-lg transition-colors"
                title={t("action_edit")}
              >
                <Pencil className="w-4 h-4" />
              </button>
            )}
            {onDelete && (
              <button 
                onClick={(e) => { e.stopPropagation(); onDelete(); }} 
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title={t("action_delete")}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* --- HAUPTBEREICH --- */}
      <div className="flex flex-col lg:flex-row gap-6 mt-4">
        
        {/* LINKS: Beschreibung & Datum */}
        <div className="flex-1 min-w-0 flex flex-col justify-between">
            <p className="text-slate-500 text-sm mb-4 line-clamp-2 min-h-[40px]">
              {project.description || t("no_description")}
            </p>

            <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <CalendarDays className="w-4 h-4" />
                <span>{t("createdAt")}: {getDate(project.createdAt || new Date().toISOString())}</span>
            </div>
        </div>

        {/* RECHTS: Statistiken & Großer CTA Button */}
        <div className="flex flex-col sm:flex-row items-center gap-6 lg:w-auto bg-slate-50 lg:bg-transparent p-5 lg:p-0 rounded-xl lg:border-l lg:border-slate-100 lg:pl-8">
          
          {/* Stats */}
          <div className="flex gap-8 mr-2">
            <div className="flex flex-col items-center min-w-[70px]">
              <span className="text-[10px] text-slate-400 font-bold uppercase mb-1 flex items-center gap-1">
                <Factory className="w-3 h-3" /> {t("dashboard_home_projects_co2_emission")}
              </span>
              <span className="text-lg font-extrabold text-slate-700">{co2} t</span>
            </div>

            <div className="flex flex-col items-center min-w-[70px]">
              <span className="text-[10px] text-slate-400 font-bold uppercase mb-1 flex items-center gap-1">
                <Leaf className="w-3 h-3" /> {t("dashboard_home_projects_co2_compensation")}
              </span>
              <span className={`text-lg font-extrabold ${isFullyCompensated ? 'text-gk-primary' : 'text-orange-500'}`}>
                {compensation} t
              </span>
            </div>
          </div>

          {/* CTA Buttons - Immer feste Breite für saubere Linie */}
          <div className="w-full sm:w-[180px] flex flex-col justify-end gap-2">
            
            {isFullyCompensated && (
                <Button 
                    onClick={() => router.push(`/dashboard/marketing?projectId=${project._id}`)}
                    variant="outline"
                    className="w-full border-gk-dark text-gk-dark hover:bg-gk-dark hover:text-white h-10 font-bold shadow-sm text-xs"
                >
                    <Megaphone className="w-4 h-4 mr-2" />
                    {t("marketing_kit")}
                </Button>
            )}

            {needsCompensation && (
              <Button 
                onClick={onUtilize} 
                className="w-full bg-gk-dark hover:bg-gk-dark/90 text-white shadow-md h-10 font-bold"
              >
                <Flame className="w-4 h-4 mr-2 text-orange-400" />
                {t("dashboard_project_utilize_gft")}
              </Button>
            )}

            {isFullyCompensated && !hasCertificate && (
              <Button 
                onClick={onCheckCert} 
                variant="outline"
                className="w-full border-orange-300 text-orange-600 hover:bg-orange-50 h-10 font-bold"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                {t("check_for_certificate")}
              </Button>
            )}

            {isFullyCompensated && hasCertificate && (
              <Button 
                onClick={onDownloadCert} 
                disabled={isCertLoading}
                className="w-full bg-gk-primary hover:bg-gk-primary/90 text-white shadow-md h-10 font-bold text-xs"
              >
                <Download className="w-4 h-4 mr-2" />
                {t("dashboard_project_download_certificate")}
              </Button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
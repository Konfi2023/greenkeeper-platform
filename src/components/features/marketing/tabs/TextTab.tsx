import { FC, useState } from "react";
import { Copy, Download, Quote, Droplets, Trees, FileText, Globe } from "lucide-react";
import { enqueueSnackbar } from "notistack";
import FileSaver from "file-saver";
import { useLocalization } from "@/hooks/useLocalization";
import { useMarketingContent } from "@/hooks/useMarketingContent";

interface TextTabProps {
  project: any;
  companyName: string;
}

// Mapping von String-Namen aus der JSON zu echten Icons
const iconMap: any = {
    Trees: Trees,
    Quote: Quote,
    FileText: FileText,
    Droplets: Droplets
};

// Verfügbare Sprachen für das Dropdown
const LANGUAGES = [
    { code: "de", label: "Deutsch" },
    { code: "en", label: "English" },
    // Hier später einfach erweitern:
    // { code: "es", label: "Español" },
];

export const TextTab: FC<TextTabProps> = ({ project, companyName }) => {
  const { t } = useLocalization();
  
  // State für die gewählte Sprache der Texte
  const [selectedLang, setSelectedLang] = useState("de");

  // Hook wird neu aufgerufen, wenn sich selectedLang ändert
  const templates = useMarketingContent(project, companyName, selectedLang);
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    enqueueSnackbar(t("Marketing.copy_success"), { variant: "success" });
  };

  const downloadText = (title: string, content: string) => {
      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      FileSaver.saveAs(blob, `${title.replace(/\s/g, "_")}_${selectedLang}.txt`);
  };

  return (
    <div className="space-y-12 max-w-5xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
            <h3 className="text-xl font-bold text-gk-dark">{t("Marketing.section_text_title")}</h3>
            <p className="text-slate-500 text-sm mt-1">
                {t("Marketing.section_text_desc")}
            </p>
        </div>

        {/* SPRACH-DROPDOWN */}
        <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <Globe className="w-4 h-4" />
            </div>
            <select
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value)}
                className="appearance-none bg-white border border-slate-200 text-gk-dark text-sm font-bold rounded-xl py-2.5 pl-10 pr-10 hover:border-gk-primary focus:outline-none focus:ring-2 focus:ring-gk-primary/20 transition-all cursor-pointer shadow-sm"
            >
                {LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                        {lang.label}
                    </option>
                ))}
            </select>
            {/* Custom Arrow Icon */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        
        {templates.map((template) => {
            const Icon = iconMap[template.icon] || FileText;

            return (
                <div key={template.id} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-gk-primary/30 hover:shadow-md transition-all flex flex-col">
                    
                    <div className="flex flex-col sm:flex-row justify-between mb-4 sm:items-center gap-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-white text-gk-primary rounded-xl border border-slate-100 shadow-sm">
                                <Icon className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gk-dark text-base">{template.title}</h4>
                                <p className="text-xs text-slate-400">Sprache: {selectedLang.toUpperCase()}</p>
                            </div>
                        </div>
                        
                        <div className="flex gap-2">
                            <button 
                                onClick={() => copyToClipboard(template.content)} 
                                className="flex items-center gap-2 text-xs font-bold text-slate-500 bg-white border border-slate-200 px-3 py-2 rounded-lg hover:text-gk-primary hover:border-gk-primary transition shadow-sm"
                            >
                                <Copy className="w-4 h-4" /> {t("Marketing.copy_text")}
                            </button>
                            <button 
                                onClick={() => downloadText(template.title, template.content)} 
                                className="flex items-center gap-2 text-xs font-bold text-gk-dark bg-white border border-slate-200 px-3 py-2 rounded-lg hover:bg-slate-100 transition shadow-sm"
                            >
                                <Download className="w-4 h-4" /> .txt
                            </button>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-slate-200 relative overflow-hidden group">
                        <p className="text-slate-600 text-sm font-medium leading-relaxed whitespace-pre-wrap font-serif">
                            {template.content}
                        </p>
                    </div>
                </div>
            );
        })}

      </div>
    </div>
  );
};
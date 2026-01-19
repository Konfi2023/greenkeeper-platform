import { FC, useState, useRef } from "react";
import Image from "next/image";
import { Trees, Check, ChevronsUpDown } from "lucide-react";
import { getMedia } from "@/redux/api-slices/api";
import { useOnClickOutside } from "@/hooks/useClickOutside";
import { useLocalization } from "@/hooks/useLocalization"; // <--- NEU

interface ProjectSelectorProps {
  projects: any[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export const ProjectSelector: FC<ProjectSelectorProps> = ({ projects, selectedId, onSelect }) => {
  const { t } = useLocalization(); // <--- NEU
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  
  useOnClickOutside(ref, () => setIsOpen(false));

  const selectedProject = projects.find(p => p._id === selectedId);

  return (
    <div className="relative w-full md:w-72 z-20" ref={ref}>
      <label className="block text-xs font-bold text-slate-400 uppercase mb-1 ml-1">
        {t("Marketing.selector_label")}
      </label>
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between bg-white border border-slate-200 hover:border-gk-primary rounded-xl px-4 py-3 shadow-sm transition-all"
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-slate-100 shrink-0 overflow-hidden relative">
             {selectedProject?.image?.hash ? (
                <Image src={getMedia(selectedProject.image.hash)} fill className="object-cover" alt="" />
             ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <Trees className="w-4 h-4" />
                </div>
             )}
          </div>
          <span className="font-bold text-gk-dark truncate">
            {selectedProject?.name || t("Marketing.selector_placeholder")}
          </span>
        </div>
        <ChevronsUpDown className="w-4 h-4 text-slate-400" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 w-full mt-2 bg-white border border-slate-100 rounded-xl shadow-xl max-h-80 overflow-y-auto animate-in fade-in zoom-in-95 duration-100">
          <div className="p-1">
            {projects.map((p) => {
              const isSelected = selectedId === p._id;
              return (
                <button
                  key={p._id}
                  onClick={() => {
                    onSelect(p._id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${
                    isSelected ? "bg-gk-primary/10 text-gk-dark" : "hover:bg-slate-50 text-slate-600"
                  }`}
                >
                  <div className="w-8 h-8 rounded-md shrink-0 overflow-hidden relative bg-slate-100">
                    {p.image?.hash ? (
                        <Image src={getMedia(p.image.hash)} fill className="object-cover" alt="" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <Trees className="w-4 h-4 opacity-50" />
                        </div>
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-bold text-sm truncate">{p.name}</p>
                    <p className="text-[10px] text-slate-400 font-medium">
                        {Math.abs(p.co2Compensation)}t {t("Marketing.compensated_suffix")}
                    </p>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-gk-primary" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
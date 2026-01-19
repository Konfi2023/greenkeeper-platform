import { FC } from "react";
import Image from "next/image";
import { Trees, Check, ChevronRight } from "lucide-react";
import { getMedia } from "@/redux/api-slices/api";

interface ProjectListProps {
  projects: any[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export const ProjectList: FC<ProjectListProps> = ({ projects, selectedId, onSelect }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-clean overflow-hidden sticky top-6">
      <div className="p-5 border-b border-slate-50 bg-slate-50/30">
        <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Wähle ein Projekt</h3>
      </div>
      <div className="flex flex-col p-3 gap-2 max-h-[600px] overflow-y-auto">
        {projects.map((p) => {
          const isSelected = selectedId === p._id;
          return (
            <button
              key={p._id}
              onClick={() => onSelect(p._id)}
              className={`group flex items-center gap-4 p-4 rounded-2xl text-left transition-all border ${
                isSelected
                  ? "bg-gk-primary/5 border-gk-primary/30 shadow-sm"
                  : "bg-white border-transparent hover:bg-slate-50"
              }`}
            >
              <div className={`w-12 h-12 rounded-xl shrink-0 overflow-hidden relative shadow-sm ${isSelected ? 'ring-2 ring-gk-primary ring-offset-2' : ''}`}>
                {p.image?.hash ? (
                  <Image src={getMedia(p.image.hash)} fill className="object-cover" alt="" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                    <Trees className="w-6 h-6 text-green-600/50" />
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className={`font-bold truncate ${isSelected ? 'text-gk-dark' : 'text-slate-600'}`}>{p.name}</p>
                <p className="text-xs text-slate-400 font-medium flex items-center gap-1">
                  <Check className="w-3 h-3 text-gk-primary" />
                  {Math.abs(p.co2Compensation)}t kompensiert
                </p>
              </div>
              {isSelected && <ChevronRight className="w-5 h-5 text-gk-primary" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
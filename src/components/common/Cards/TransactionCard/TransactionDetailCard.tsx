import { FC, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocalization } from "@/hooks/useLocalization";
import { getMedia } from "@/redux/api-slices/api";
import { ChevronDown, MapPin, TreeDeciduous, ExternalLink, Leaf } from "lucide-react";

interface IProject {
  _id: string;
  name: string;
  location: string;
  area: string;
  link: string;
  image: any;
  gft: number;
}

interface TransactionDetailCardProps {
  project: IProject;
  type: number; // 1 = charge, 2 = burn
  indexes?: string[];
}

export const TransactionDetailCard: FC<TransactionDetailCardProps> = ({ project, type, indexes }) => {
  const { name, location, area, image, link, gft } = project;
  const isChargeType = type === 1;
  const [collapsed, setCollapsed] = useState(false);
  const { t } = useLocalization();

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
      <div className="flex flex-col sm:flex-row gap-6">
        
        {/* Bild */}
        <div className="relative w-full sm:w-32 h-32 shrink-0 rounded-2xl overflow-hidden bg-slate-100">
            {image?.hash ? (
                <Image src={getMedia(image.hash)} alt={name} fill className="object-cover" />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-300">
                    <TreeDeciduous className="w-8 h-8" />
                </div>
            )}
        </div>

        {/* Inhalt */}
        <div className="flex-1 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-gk-dark mb-1">{name || "Unbekanntes Projekt"}</h3>
            
            <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-4">
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {location || "-"}</span>
                <span className="flex items-center gap-1"><TreeDeciduous className="w-3 h-3" /> {area || "-"} m²</span>
            </div>

            <button 
                onClick={() => setCollapsed(!collapsed)} 
                className="text-xs font-bold text-slate-400 hover:text-gk-primary flex items-center gap-1 transition-colors w-fit"
            >
                {t("view_details") || "Details anzeigen"} <ChevronDown className={`w-3 h-3 transition-transform ${collapsed ? "rotate-180" : ""}`} />
            </button>
        </div>

        {/* Menge */}
        <div className="flex flex-col items-end justify-center min-w-[100px] border-l border-slate-50 pl-6">
            <span className="text-xs font-bold uppercase text-slate-400 mb-1">Menge</span>
            <div className={`px-4 py-1.5 rounded-full font-bold text-lg ${isChargeType ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-600"}`}>
                {isChargeType ? "+" : "-"}{gft} GFT
            </div>
        </div>
      </div>

      {/* Collapsed Details */}
      {collapsed && (
        <div className="mt-6 pt-6 border-t border-slate-50 animate-in slide-in-from-top-2">
            <div className="flex items-center gap-2 mb-4">
                <Link href={link || "#"} target="_blank" className="text-sm font-bold text-gk-primary hover:underline flex items-center gap-1">
                    <ExternalLink className="w-3 h-3" /> {t("charge_view_more") || "Projektdetails ansehen"}
                </Link>
            </div>

            <div>
                <p className="text-xs font-bold text-slate-400 uppercase mb-2">
                    {t("token_indexes") || "Token Indizes (Nachweis)"}
                </p>
                <div className="flex flex-wrap gap-2">
                    {indexes && indexes.length > 0 ? (
                        indexes.map((idx, i) => (
                            <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 text-slate-600 text-xs font-mono border border-slate-100">
                                <Leaf className="w-3 h-3 text-gk-primary" /> {idx}
                            </span>
                        ))
                    ) : (
                        <span className="text-sm text-slate-400 italic">{t("no_token_indexes")}</span>
                    )}
                </div>
            </div>
        </div>
      )}
    </div>
  );
};
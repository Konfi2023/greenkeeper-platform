import { FC, useContext, useState } from "react";
import Image from "next/image";
import { useLocalization } from "@/hooks/useLocalization";
import { IProduct } from "@/types/products.types";
import { ChargeContext } from "@/providers/ChargeContext";
import { getMedia } from "@/redux/api-slices/api";
import { Counter } from "@/components/common/Counter"; 
import { MapPin, Info, TreeDeciduous } from "lucide-react";
import { ProjectDetailsModal } from "@/components/common/ProjectModal/ProjectDetailsModal";

interface ChargeProjectCardProps {
  product: IProduct;
  layout?: "grid" | "list";
}

export const ChargeProjectCard: FC<ChargeProjectCardProps> = ({ product, layout = "grid" }) => {
  const { t } = useLocalization();
  const { basket, setBasket } = useContext(ChargeContext);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const { _id, name, location, area, image, totalGft, gftAvailable, status } = product;
  
  const findBasket = basket.find((item) => item.product._id === _id);
  const currentCount = findBasket?.gft || 0;
  
  const isSoldOut = status === 5 || gftAvailable === 0;

  const updateBasket = (newCount: number) => {
    if (newCount < 0 || newCount > gftAvailable) return;
    setBasket((prev) => {
      const existingIndex = prev.findIndex((p) => p.product._id === _id);
      if (newCount === 0) return prev.filter((p) => p.product._id !== _id);
      if (existingIndex >= 0) {
        const newBasket = [...prev];
        newBasket[existingIndex] = { ...newBasket[existingIndex], gft: newCount };
        return newBasket;
      }
      return [...prev, { product, gft: newCount }];
    });
  };

  const progressPercentage = ((totalGft - gftAvailable) / totalGft) * 100;

  // I18N Helper: Ersetzt den Platzhalter im String (z.B. "Noch --count-- verfügbar")
  const remainingText = t("charge_card_remaining").replace("--count--", gftAvailable.toString());

  // --- GRID VIEW (Kacheln) ---
  if (layout === "grid") {
    return (
      <>
        <div className={`group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full ${isSoldOut ? 'opacity-80' : ''}`}>
          
          <div className="relative h-48 w-full overflow-hidden shrink-0">
            <Image
              src={getMedia(image?.hash || "")}
              alt={name}
              fill
              className={`object-cover transition-transform duration-700 group-hover:scale-105 ${isSoldOut ? 'grayscale' : ''}`}
            />
            {isSoldOut && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-grayscale">
                <span className="bg-white/90 text-gk-dark px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                  {t("sold_out")}
                </span>
              </div>
            )}
            {!isSoldOut && (
               <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-gk-dark flex items-center gap-1 shadow-sm">
                  <TreeDeciduous className="w-3 h-3 text-gk-primary" /> {area} m²
               </div>
            )}
          </div>

          <div className="p-5 flex-1 flex flex-col gap-4">
            <div>
                <h3 className="text-lg font-bold text-gk-dark line-clamp-1">{name}</h3>
                <div className="flex items-center gap-1 text-slate-400 text-xs mt-1">
                  <MapPin className="w-3 h-3" /> <span className="line-clamp-1">{location}</span>
                </div>
            </div>

            {!isSoldOut && (
               <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-400 uppercase font-bold">
                     <span>{t("charge_card_sold_progress")}</span>
                     <span>{Math.round(progressPercentage)}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-gk-primary h-full rounded-full transition-all duration-1000" style={{ width: `${progressPercentage}%` }} />
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                      {/* Hier wird der dynamische String verwendet */}
                      <span>{remainingText}</span>
                  </div>
               </div>
            )}

            <div className="mt-auto pt-2 flex items-center justify-between gap-3">
               <button onClick={() => setIsDetailsOpen(true)} className="text-xs font-bold text-slate-400 hover:text-gk-primary flex items-center gap-1 transition-colors">
                  <Info className="w-4 h-4" /> {t("view_details")}
               </button>
               
               {!isSoldOut && (
                  <div className="scale-90 origin-right">
                     <Counter 
                        counter={currentCount}
                        onIncrease={() => updateBasket(currentCount + 1)}
                        onDecrease={() => updateBasket(currentCount - 1)}
                        onChange={(e) => updateBasket(Number(e.target.value))}
                     />
                  </div>
               )}
            </div>
          </div>
        </div>
        <ProjectDetailsModal isOpen={isDetailsOpen} onClose={() => setIsDetailsOpen(false)} product={product} />
      </>
    );
  }

  // --- LIST VIEW (Zeilen - FIX) ---
  return (
    <>
      <div className={`group bg-white rounded-2xl border border-slate-100 p-4 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-6 ${isSoldOut ? 'opacity-70' : ''}`}>
          
          {/* 1. Bild (Links) */}
          <div className="relative w-full sm:w-48 h-32 rounded-xl overflow-hidden shrink-0">
              <Image
                  src={getMedia(image?.hash || "")}
                  alt={name}
                  fill
                  className={`object-cover ${isSoldOut ? 'grayscale' : ''}`}
              />
              {isSoldOut && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <span className="bg-white/90 text-xs font-bold px-2 py-1 rounded shadow">{t("sold_out")}</span>
                </div>
              )}
          </div>
          
          {/* 2. Mitte: Infos & Details */}
          <div className="flex-1 w-full flex flex-col justify-between py-1">
              <div>
                  <h3 className="text-lg font-bold text-gk-dark">{name}</h3>
                  <div className="flex items-center gap-1 text-slate-400 text-xs mt-1 mb-3">
                      <MapPin className="w-3 h-3" /> {location}
                  </div>
              </div>
              
              {!isSoldOut && (
                <div className="w-full max-w-md space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400 uppercase font-bold">
                        <span>{t("charge_card_sold_progress")}</span>
                        <span>{Math.round(progressPercentage)}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-gk-primary h-full rounded-full" style={{ width: `${progressPercentage}%` }} />
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                        {remainingText}
                    </div>
                </div>
              )}

              <button onClick={() => setIsDetailsOpen(true)} className="text-xs font-bold text-slate-400 hover:text-gk-primary flex items-center gap-1 transition-colors mt-3 w-fit">
                  <Info className="w-3 h-3" /> {t("view_details")}
              </button>
          </div>

          {/* 3. Rechts: Hard Facts & Action (FIXED ALIGNMENT) */}
          <div className="w-full sm:w-auto flex flex-row sm:flex-col justify-between sm:items-end gap-4 pl-0 sm:pl-6 sm:border-l sm:border-slate-100 min-w-[140px]">
               
               {/* Oben: Fläche */}
               <div className="text-left sm:text-right">
                   <span className="block text-lg font-bold text-gk-primary">{area} m²</span>
                   <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{t("charge_card_area")}</span>
               </div>

               {/* Unten: Counter */}
               <div>
                   {isSoldOut ? (
                       <span className="text-slate-400 text-sm font-medium italic">{t("charge_card_unavailable")}</span>
                   ) : (
                       <Counter 
                          counter={currentCount}
                          onIncrease={() => updateBasket(currentCount + 1)}
                          onDecrease={() => updateBasket(currentCount - 1)}
                          onChange={(e) => updateBasket(Number(e.target.value))}
                       />
                   )}
               </div>
          </div>
      </div>
      <ProjectDetailsModal isOpen={isDetailsOpen} onClose={() => setIsDetailsOpen(false)} product={product} />
    </>
  );
};
import { FC } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { X, FileText, MapPin, TreeDeciduous } from "lucide-react";
import { IProduct } from "@/types/products.types";
import { useLocalization } from "@/hooks/useLocalization";
import Image from "next/image";
import { getMedia } from "@/redux/api-slices/api";

interface ProjectDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: IProduct;
}

export const ProjectDetailsModal: FC<ProjectDetailsModalProps> = ({ isOpen, onClose, product }) => {
  const { t } = useLocalization();

  // Helper für Dokumente
  const documents = [
    { file: product.ForstvertragPDF, label: "doc_forestry_contract" },
    { file: product.projektBeschreibungPDF, label: "doc_description" },
    { file: product.jahresberichtPDF, label: "doc_annual_report" },
    { file: product.MarketingmaterialienPDF, label: "doc_marketing" },
  ].filter(doc => doc.file?.hash);

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-[99999]">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
          
          {/* Header Bild */}
          <div className="relative h-48 w-full shrink-0">
            <Image src={getMedia(product.image?.hash || "")} alt={product.name} fill className="object-cover" />
            <button onClick={onClose} className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full text-white transition-all">
              <X className="w-6 h-6" />
            </button>
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-6 pt-20">
                <h2 className="text-3xl font-bold text-white">{product.name}</h2>
                <div className="flex items-center gap-4 text-white/90 text-sm mt-1">
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4"/> {product.location}</span>
                    <span className="flex items-center gap-1"><TreeDeciduous className="w-4 h-4"/> {product.area} m²</span>
                </div>
            </div>
          </div>

          {/* Content Scrollbar */}
          <div className="p-8 overflow-y-auto">
            <div className="mb-8">
                <h3 className="text-lg font-bold text-gk-dark mb-2">{t("project_about")}</h3>
                <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                    {product.description || "Keine Beschreibung verfügbar."}
                </p>
            </div>

            {documents.length > 0 && (
                <div>
                    <h3 className="text-lg font-bold text-gk-dark mb-4">{t("project_documents")}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {documents.map((doc, idx) => (
                            <a 
                                key={idx} 
                                href={getMedia(doc.file?.hash || "", false)} 
                                target="_blank"
                                className="flex items-center gap-3 p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-gk-primary hover:shadow-md transition-all group"
                            >
                                <div className="bg-white p-2 rounded-lg text-gk-primary group-hover:bg-gk-primary group-hover:text-white transition-colors">
                                    <FileText className="w-5 h-5" />
                                </div>
                                <span className="font-semibold text-slate-700">{t(doc.label)}</span>
                            </a>
                        ))}
                    </div>
                </div>
            )}
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};
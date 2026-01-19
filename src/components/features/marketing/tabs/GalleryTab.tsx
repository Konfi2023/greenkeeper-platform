import { FC } from "react";
import Image from "next/image";
import { Download, Images } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getMedia } from "@/redux/api-slices/api";
import FileSaver from "file-saver";

interface GalleryTabProps {
  project: any;
}

export const GalleryTab: FC<GalleryTabProps> = ({ project }) => {

  // HELPER: Unterscheidet zwischen Sanity-URL und Backend-Hash
  const resolveImageUrl = (hashOrUrl: string) => {
    if (!hashOrUrl) return "";
    if (hashOrUrl.startsWith("http")) return hashOrUrl; // Sanity
    return getMedia(hashOrUrl); // Altes Backend
  };

  const downloadImage = async (hashOrUrl: string, name: string) => {
    const url = resolveImageUrl(hashOrUrl);
    FileSaver.saveAs(url, name);
  };

  const galleryImages = project.galleryImages && project.galleryImages.length > 0 
    ? project.galleryImages 
    : [project.image]; 

  const validImages = galleryImages.filter((img: any) => img?.hash);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <div className="flex items-center gap-3">
            <div className="p-2 bg-gk-primary/10 rounded-lg text-gk-primary">
                <Images className="w-5 h-5" />
            </div>
            <div>
                <h3 className="text-xl font-bold text-gk-dark">Projekt-Galerie: {project.name}</h3>
                <p className="text-slate-500 text-sm">Hochauflösende Originalaufnahmen aus dem Wald zur freien Verwendung.</p>
            </div>
        </div>

        {validImages.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {validImages.map((img: any, idx: number) => {
                    const imageUrl = resolveImageUrl(img.hash);
                    
                    return (
                        <div key={idx} className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm hover:shadow-md transition-all">
                            <Image 
                                src={imageUrl} 
                                alt={`Wald Bild ${idx + 1}`} 
                                fill 
                                className="object-cover transition-transform duration-500 group-hover:scale-110" 
                            />
                            
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                <Button 
                                    size="sm" 
                                    variant="secondary"
                                    onClick={() => downloadImage(img.hash, `wald-${idx+1}.jpg`)}
                                    className="font-bold bg-white text-gk-dark hover:bg-slate-100"
                                >
                                    <Download className="w-4 h-4 mr-2" /> Download
                                </Button>
                            </div>
                        </div>
                    );
                })}
            </div>
        ) : (
            <div className="p-12 text-center bg-slate-50 rounded-2xl border border-slate-100 border-dashed text-slate-400">
                <Images className="w-10 h-10 mx-auto mb-3 opacity-50" />
                <p>Aktuell stehen keine weiteren Bilder zur Verfügung.</p>
            </div>
        )}
    </div>
  );
};
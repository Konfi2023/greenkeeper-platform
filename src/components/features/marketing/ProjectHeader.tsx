import { FC } from "react";
import Image from "next/image";
import { Map as MapIcon } from "lucide-react";
import { resolveImageUrl } from "@/lib/imageUtils"; // <--- NEU

interface ProjectHeaderProps {
  project: any;
}

export const ProjectHeader: FC<ProjectHeaderProps> = ({ project }) => {
  // Wir nutzen jetzt den Helper statt getMedia direkt
  const imageUrl = resolveImageUrl(project.image?.hash);

  return (
    <div className="relative h-56 w-full bg-slate-900">
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt="Project Cover"
          fill
          className="object-cover opacity-80"
          // Wichtig für Sanity Bilder: unoptimized hilft manchmal bei externen Quellen, 
          // aber remotePatterns in next.config sollte reichen.
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-r from-gk-dark to-gk-primary opacity-80" />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
        <h2 className="text-4xl font-extrabold text-white mb-2">{project.name}</h2>
        <p className="text-white/80 font-medium flex items-center gap-2 text-sm bg-white/10 backdrop-blur-md w-fit px-3 py-1 rounded-full border border-white/10">
          <MapIcon className="w-4 h-4" /> {project.location || "Standort unbekannt"}
        </p>
      </div>
    </div>
  );
};
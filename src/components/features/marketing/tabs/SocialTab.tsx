import { FC, useState } from "react";
import Image from "next/image";
import { Share2, Globe, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/router";
import { resolveImageUrl } from "@/lib/imageUtils";

// Daten importieren
import deContent from "@/data/marketing/de.json";
import enContent from "@/data/marketing/en.json";

interface SocialTabProps {
  project: any;
  companyLogo: string | undefined;
}

const LANGUAGES = [
    { code: "de", label: "Deutsch" },
    { code: "en", label: "English" },
];

export const SocialTab: FC<SocialTabProps> = ({ project, companyLogo }) => {
  const router = useRouter();
  const [selectedLang, setSelectedLang] = useState("de");

  const currentContent = selectedLang === "en" ? enContent : deContent;
  const quoteTemplate = currentContent.find(c => c.id === "social_quote") || currentContent[0];

  // @ts-ignore
  const badgeText = quoteTemplate.badge || "KLIMASCHUTZ"; 
  // @ts-ignore
  const verifiedText = quoteTemplate.verified || "VERIFIZIERT";
  
  // WICHTIG: Ersetzt durch forestName (aus Sanity)
  const nameToUse = project.forestName || project.name; // Fallback zur Sicherheit

  const socialText = quoteTemplate.content
    .replace(/{{name}}/g, nameToUse)
    .replace(/{{PROJECT_NAME}}/g, nameToUse);

  // Projektbild URL auflösen
  const projectImageUrl = resolveImageUrl(project.image?.hash);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* HEADER & SPRACHWAHL */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
            <div className="p-2 bg-gk-primary/10 rounded-lg text-gk-primary">
                <Share2 className="w-5 h-5" />
            </div>
            <div>
                <h3 className="text-xl font-bold text-gk-dark">Social Media Assets</h3>
                <p className="text-slate-500 text-sm">Teile dein Engagement mit der Community.</p>
            </div>
        </div>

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
                    <option key={lang.code} value={lang.code}>{lang.label}</option>
                ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                 <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
        </div>
      </div>

      {/* --- PREVIEW GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* CARD 1: SQUARE */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col gap-6">
              <div className="flex justify-between items-center">
                  <span className="font-bold text-gk-dark text-sm bg-white px-3 py-1 rounded-full border border-slate-100 shadow-sm">Instagram Post (1:1)</span>
                  <Button disabled variant="outline" size="sm">Vorschau</Button>
              </div>

              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl group bg-slate-800">
                  {projectImageUrl ? (
                      <Image src={projectImageUrl} fill className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105" alt="Post" />
                  ) : (
                      <div className="w-full h-full bg-gradient-to-br from-green-800 to-slate-900" />
                  )}
                  
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                      <div className="bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-white/50 relative">
                          <div className="absolute -top-3 left-6 bg-gk-accent text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                             {badgeText}
                          </div>
                          <p className="text-gk-dark font-serif text-lg leading-relaxed italic mb-4">"{socialText}"</p>
                          
                          <div className="flex items-center justify-start border-t border-slate-100 pt-3">
                              <div className="flex items-center gap-2">
                                  <CheckCircle2 className="w-4 h-4 text-gk-primary" />
                                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">{verifiedText}</span>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>

          {/* CARD 2: PORTRAIT */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col gap-6">
              <div className="flex justify-between items-center">
                  <span className="font-bold text-gk-dark text-sm bg-white px-3 py-1 rounded-full border border-slate-100 shadow-sm">Story (9:16)</span>
                  <Button disabled variant="outline" size="sm">Vorschau</Button>
              </div>

              <div className="relative aspect-[9/16] w-2/3 mx-auto rounded-2xl overflow-hidden shadow-xl group bg-slate-800 border-4 border-white">
                  {projectImageUrl ? (
                      <Image src={projectImageUrl} fill className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105" alt="Story" />
                  ) : (
                      <div className="w-full h-full bg-gradient-to-br from-green-800 to-slate-900" />
                  )}
                  
                  <div className="absolute inset-0 p-4 flex flex-col justify-end pb-12">
                       <div className="bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-white/50 text-center relative">
                          <p className="text-gk-dark font-serif text-sm leading-relaxed italic">"{socialText}"</p>
                       </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};
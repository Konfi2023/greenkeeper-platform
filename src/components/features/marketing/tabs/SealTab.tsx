import { FC, useState } from "react";
import { Copy, Check } from "lucide-react";
import Logo from "@/components/ui/seal";
import { enqueueSnackbar } from "notistack";
import { useLocalization } from "@/hooks/useLocalization";

interface SealTabProps {
  project: any;
}

export const SealTab: FC<SealTabProps> = ({ project }) => {
  const { t } = useLocalization();
  const [copied, setCopied] = useState(false);
  const [colorMode, setColorMode] = useState<"light" | "dark">("light");

  const topText = "A GREENKEEPER COMPANY";
  const bottomText = "PROTECTING FORESTS";

  // LOGIK:
  // 1. Link-Ziel: Wir nutzen die offizielle Zertifikats-ID (cert_...), falls vorhanden. 
  //    Das führt direkt zum validen Register-Eintrag.
  //    Fallback ist die Projekt-ID, falls das Zertifikat noch nicht synchronisiert wurde.
  const verifyId = project.certificateIdn || project._id;

  // 2. Bild-Quelle: Das Siegel-Bild wird technisch über die Projekt-ID generiert.
  const badgeUrl = `https://api.greenkeeper.eco/badges/${project._id}.png?style=stamp&theme=${colorMode}`;

  // 3. Der fertige Embed-Code
  const embedCode = `<a href="https://greenkeeper.eco/verify?id=${verifyId}" target="_blank">
  <img src="${badgeUrl}" alt="Greenkeeper Corporate Seal" width="180" />
</a>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    enqueueSnackbar(t("Marketing.copy_success"), { variant: "success" });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col xl:flex-row gap-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* --- LINKE SEITE: VORSCHAU --- */}
      <div className="xl:w-1/3 flex flex-col items-center justify-center">
        
        {/* Toggle */}
        <div className="flex bg-slate-100 p-1 rounded-lg mb-10">
            <button 
                onClick={() => setColorMode("light")}
                className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${colorMode === 'light' ? 'bg-white shadow text-gk-dark' : 'text-slate-400'}`}
            >
                {t("Marketing.mode_light")}
            </button>
            <button 
                onClick={() => setColorMode("dark")}
                className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${colorMode === 'dark' ? 'bg-gk-dark shadow text-white' : 'text-slate-400'}`}
            >
                {t("Marketing.mode_dark")}
            </button>
        </div>

        {/* --- DAS SIEGEL (SVG VORSCHAU) --- */}
        <div className={`
            relative w-56 h-56 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500
            ${colorMode === 'light' ? 'bg-white' : 'bg-gk-dark'}
        `}>
             
             <div className="absolute inset-0 w-full h-full p-0 z-20">
                <svg viewBox="0 0 100 100" width="100%" height="100%">
                    <defs>
                        <path id="curveTop" d="M 21,50 A 29,29 0 1,1 79,50" />
                        <path id="curveBottom" d="M 15,50 A 35,35 0 0,0 85,50" />
                    </defs>
                    
                    <text fontSize="5.2" fontWeight="bold" letterSpacing="0.15em" className={colorMode === 'light' ? 'fill-gk-dark' : 'fill-white'}>
                        <textPath 
                            xlinkHref="#curveTop" 
                            startOffset="50%" 
                            textAnchor="middle" 
                        >
                            {topText}
                        </textPath>
                    </text>

                    <text fontSize="5.2" fontWeight="bold" letterSpacing="0.15em" className={colorMode === 'light' ? 'fill-gk-dark' : 'fill-white'}>
                        <textPath 
                            xlinkHref="#curveBottom" 
                            startOffset="50%" 
                            textAnchor="middle" 
                        >
                            {bottomText}
                        </textPath>
                    </text>
                </svg>
             </div>

             <div className={`w-32 h-32 z-10 ${colorMode === 'dark' ? 'brightness-0 invert opacity-90' : ''}`}>
                 <Logo showText={false} className="w-full h-full" />
             </div>

        </div>
        
        <p className="text-xs text-slate-400 mt-10 font-medium uppercase tracking-wider flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            {t("Marketing.seal_preview")}
        </p>
      </div>


      {/* --- RECHTE SEITE: CODE --- */}
      <div className="xl:w-2/3 space-y-6 flex flex-col justify-center">
        <div>
          <h4 className="text-xl font-bold text-gk-dark mb-2">{t("Marketing.seal_title")}</h4>
          <p className="text-slate-500 leading-relaxed text-sm">
            {t("Marketing.seal_desc")}
          </p>
        </div>

        <div className="relative group rounded-xl overflow-hidden shadow-lg bg-[#0f172a] border border-slate-800">
          <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5">
            <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="text-xs text-slate-500 font-mono">{t("Marketing.embed_code")}</span>
          </div>
          
          <pre className="p-6 text-sm text-blue-300 font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed">
            {embedCode}
          </pre>

          <button
            onClick={handleCopy}
            className="absolute bottom-4 right-4 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 backdrop-blur-sm transition-all border border-white/10"
          >
            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            {copied ? t("Marketing.copy_success") : t("Marketing.copy_code")}
          </button>
        </div>
      </div>
    </div>
  );
};
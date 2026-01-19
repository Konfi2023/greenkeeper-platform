import Head from "next/head";
import { GetStaticPropsContext } from 'next';
import { useState, useEffect } from "react";
import { useTranslations } from "next-intl"; 
import { useRouter } from "next/router";
import { useGetCertificateValidationMutation, getMedia } from "@/redux/api-slices/api";
// AppLayout Import entfernt, da global in _app.tsx
import Logo from "@/components/ui/Logo"; 
import Image from "next/image";
import { 
  Search, 
  CheckCircle2, 
  XCircle, 
  ExternalLink, 
  ShieldCheck, 
  Loader2, 
  MapPin,
  Leaf,
  Satellite
} from "lucide-react";

export default function VerifyPage() {
  const t = useTranslations("Verify"); 
  const router = useRouter();
  const { id } = router.query;

  const [searchQuery, setSearchQuery] = useState("");
  
  const [validate, { data, isLoading, isError, isSuccess }] = useGetCertificateValidationMutation();
  const certData = data?.certificateData;
  const status = data?.status;

  useEffect(() => {
    if (id && typeof id === 'string') {
        setSearchQuery(id);
        validate({ certificateIdn: id });
    }
  }, [id, validate]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push({ pathname: '/verify', query: { id: searchQuery } }, undefined, { shallow: true });
    await validate({ certificateIdn: searchQuery });
    setTimeout(() => {
        document.getElementById("results")?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const getDisplayHash = (data: any) => {
    if (!data) return "";
    
    if (data.transactionId && (data.transactionId.includes('*') || data.transactionId === 'pending')) {
        if (data.blockchainURL) {
            const parts = data.blockchainURL.split('/');
            const potentialHash = parts[parts.length - 1];
            if (potentialHash.length > 20) return potentialHash;
        }
    }
    return data.transactionId;
  };

  const getImageUrl = (image: any) => {
      if (!image) return null;
      if (image.hash) return getMedia(image.hash);
      if (typeof image === 'string' && !image.startsWith('http')) return getMedia(image);
      if (typeof image === 'string') return image;
      return null;
  };

  const getQrCodeUrl = () => {
      if (typeof window === 'undefined') return "";
      const verifyUrl = `${window.location.origin}/verify?id=${searchQuery}`;
      return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&bgcolor=ffffff&data=${encodeURIComponent(verifyUrl)}`;
  };

  return (
    <>
      <Head>
        <title>{`${t('hero_title').replace("\n", " ")} | Greenkeeper`}</title>
      </Head>

      <div className="bg-slate-50 min-h-screen">
      
        {/* --- HERO SECTION (Lokalisiert) --- */}
        <section className="relative px-6 py-24 flex flex-col justify-center items-center bg-white border-b border-slate-200">
            <div className="max-w-4xl w-full text-center space-y-8 relative z-10 animate-in fade-in zoom-in-95 duration-700">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gk-dark/5 text-gk-dark text-xs font-bold uppercase tracking-wider mb-2">
                    <ShieldCheck className="w-4 h-4" /> {t('badge_official')}
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-gk-dark whitespace-pre-line leading-[1.1]">
                    {t('hero_title')}
                </h1>
                <p className="text-slate-500 text-xl max-w-xl mx-auto leading-relaxed">
                    {t('hero_desc')}
                </p>

                <form onSubmit={handleSearch} className="mt-12 relative max-w-lg mx-auto w-full">
                    <div className="relative flex items-center group">
                        <Search className="absolute left-5 text-slate-400 w-6 h-6 group-focus-within:text-gk-primary transition-colors" />
                        <input 
                            type="text" 
                            placeholder={t('search_placeholder')}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-14 pr-36 py-5 rounded-2xl border-2 border-slate-200 shadow-xl focus:ring-4 focus:ring-gk-primary/10 focus:border-gk-primary outline-none transition-all text-lg text-gk-dark font-medium placeholder:text-slate-300 bg-white"
                        />
                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className="absolute right-3 bg-gk-primary text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-gk-primary/90 transition disabled:opacity-70 flex items-center gap-2 shadow-md transform active:scale-95"
                        >
                            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                            {t('btn_check')}
                        </button>
                    </div>
                </form>
            </div>
        </section>

        {/* --- RESULTS SECTION --- */}
        <section id="results" className="px-6 py-24 min-h-[50vh]">
            <div className="max-w-7xl mx-auto">
                
                {isLoading && (
                    <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                        <Loader2 className="w-12 h-12 animate-spin mb-4 text-gk-primary" />
                        <p>{t('loading')}</p>
                    </div>
                )}

                {isSuccess && status === 'verified' && certData && (
                    <div className="animate-in slide-in-from-bottom-8 duration-700">
                        
                        {/* Status Badge (Lokalisiert) */}
                        <div className="flex items-center gap-3 mb-8 bg-green-50 p-4 rounded-xl border border-green-100 text-green-800 max-w-fit">
                            <CheckCircle2 className="w-6 h-6 fill-green-600 text-white" />
                            <div>
                                <div className="font-bold">{t('status_valid')}</div>
                                <div className="text-xs opacity-80">{t('status_valid_desc')}</div>
                            </div>
                        </div>

                        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
                            
                            {/* --- LEFT COLUMN (Zusammenfassung - Lokalisiert) --- */}
                            <div className="lg:col-span-2 space-y-6">
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
                                    <div>
                                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{t('card_holder')}</h3>
                                        <p className="text-lg font-bold text-gk-dark">{certData.certificateHolder}</p>
                                        <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line mt-2">
                                            {certData.holderAddress || t('card_address_verified')}
                                        </p>
                                        {certData.holderTaxId && (
                                            <p className="text-xs text-slate-400 mt-2 font-mono bg-slate-50 inline-block px-2 py-1 rounded">Tax-ID: {certData.holderTaxId}</p>
                                        )}
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{t('card_date')}</h3>
                                            <p className="font-medium text-slate-700">{new Date(certData.date).toLocaleDateString()}</p>
                                        </div>
                                        <div>
                                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{t('card_offset')}</h3>
                                            <p className="font-bold text-green-600">{Math.abs(certData.co2Compensation)} t</p>
                                        </div>
                                    </div>
                                    <div>
                                       <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{t('card_proof')}</h3>
                                       <a 
                                          href={certData.blockchainURL || "#"} 
                                          target="_blank"
                                          className="text-[10px] font-mono bg-slate-50 text-slate-600 p-3 rounded-xl border border-slate-200 break-all block hover:bg-slate-100 hover:text-gk-primary transition"
                                       >
                                           <div className="flex items-center gap-2 mb-1">
                                               <ShieldCheck className="w-3 h-3" />
                                               <span className="font-bold">{t('card_hash')}</span>
                                           </div>
                                           {getDisplayHash(certData)} 
                                           <ExternalLink className="inline w-3 h-3 ml-1"/>
                                       </a>
                                    </div>
                                </div>
                            </div>

                            {/* --- RIGHT COLUMN: THE DIGITAL TWIN (ALWAYS ENGLISH) --- */}
                            <div className="lg:col-span-3">
                                <div className="bg-white shadow-2xl rounded-lg overflow-hidden relative text-[#1f2937] border border-slate-200">
                                    
                                    {/* Watermark Hintergrund */}
                                    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                                        <div className="absolute inset-0 opacity-[0.03]" style={{
                                            backgroundImage: `radial-gradient(circle at 0% 0%, rgba(44, 51, 37, 1) 0%, transparent 40%), radial-gradient(circle at 100% 100%, rgba(74, 89, 62, 1) 0%, transparent 40%)`
                                        }}></div>
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[30deg] font-serif text-9xl font-black text-[#2C3325] opacity-[0.015] whitespace-nowrap select-none">
                                            Greenkeeper
                                        </div>
                                        <div className="absolute inset-8 border-2 border-slate-100 outline outline-1 outline-black/5 -outline-offset-4"></div>
                                    </div>

                                    <div className="relative z-10 p-8 md:p-12 flex flex-col gap-10">
                                        
                                        {/* CERT HEADER (ENGLISH) */}
                                        <header className="flex justify-between items-end border-b-2 border-[#2C3325] pb-6">
                                            <div>
                                                <div className="scale-90 origin-left">
                                                    <Logo />
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4a593e]">Verified Carbon Compensation</p>
                                                <h1 className="font-serif text-3xl text-[#2C3325] uppercase tracking-wide">Certificate</h1>
                                            </div>
                                        </header>

                                        {/* HERO METRIC (ENGLISH) */}
                                        <div className="bg-gradient-to-br from-[#2C3325] to-[#4a593e] text-white p-6 rounded-xl flex justify-between items-center shadow-md">
                                            <div>
                                                <h2 className="font-serif text-4xl md:text-5xl leading-none">
                                                    {Math.abs(certData.co2Compensation)} <span className="font-sans text-base font-normal opacity-80">Tons CO₂e</span>
                                                </h2>
                                                <div className="text-xs opacity-80 mt-2 font-light">
                                                    Offset for: <strong>{certData.project}</strong>
                                                </div>
                                            </div>
                                            <div className="hidden sm:flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-white/20">
                                                <span className="w-2 h-2 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]"></span>
                                                Blockchain Verified
                                            </div>
                                        </div>

                                        {/* INFO GRID IM ZERTIFIKAT (ENGLISH) */}
                                        <div className="grid md:grid-cols-[1.4fr_1fr] gap-8">
                                            <div>
                                                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold block mb-1">Issued To</span>
                                                <h3 className="text-xl font-bold text-[#1f2937] mb-1">{certData.certificateHolder}</h3>
                                                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line mt-2">
                                                    {certData.holderAddress || (certData as any).address || (certData as any).companyAddress || "Verified Partner"}
                                                </p>
                                                {(certData.holderTaxId || (certData as any).taxID) && (
                                                    <p className="mt-2 text-xs text-slate-400 font-mono">TAX ID: {certData.holderTaxId || (certData as any).taxID}</p>
                                                )}
                                            </div>
                                            <div>
                                                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold block mb-2">Certificate Details</span>
                                                <table className="w-full text-sm">
                                                    <tbody>
                                                        <tr className="border-b border-slate-100">
                                                            <td className="py-1.5 text-slate-500">Certificate ID</td>
                                                            <td className="py-1.5 text-right font-mono font-medium text-xs break-all">{searchQuery}</td>
                                                        </tr>
                                                        <tr className="border-b border-slate-100">
                                                            <td className="py-1.5 text-slate-500">Issued</td>
                                                            <td className="py-1.5 text-right font-medium">{new Date(certData.date).toLocaleDateString('en-GB')}</td>
                                                        </tr>
                                                        <tr className="border-b border-slate-100">
                                                            <td className="py-1.5 text-slate-500">Period</td>
                                                            <td className="py-1.5 text-right font-medium text-xs">{certData.period || new Date().getFullYear()}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="py-1.5 text-slate-500">Status</td>
                                                            <td className="py-1.5 text-right font-bold text-[#4a593e]">Retired</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        {/* FOREST LIST MIT BILDERN (ENGLISH) */}
                                        <div>
                                            <h4 className="font-serif text-lg text-[#2C3325] border-b border-slate-200 pb-2 mb-4">Supporting Forests (Allocation)</h4>
                                            <div className="space-y-4">
                                                {certData.productsData?.map((forest: any, idx: number) => {
                                                    const satLink = forest.satelliteLink || forest.link;
                                                    const imageUrl = getImageUrl(forest.image);

                                                    return (
                                                    <div key={idx} className="flex flex-col sm:flex-row border border-slate-200 rounded-lg overflow-hidden bg-white shadow-[0_2px_5px_rgba(0,0,0,0.02)]">
                                                        
                                                        {/* Wald Bild */}
                                                        <div className="relative w-full sm:w-36 bg-slate-100 flex items-center justify-center min-h-[120px] shrink-0 overflow-hidden">
                                                            {imageUrl ? (
                                                                <Image 
                                                                    src={imageUrl} 
                                                                    alt={forest.name} 
                                                                    fill
                                                                    className="object-cover"
                                                                />
                                                            ) : (
                                                                <Leaf className="w-8 h-8 text-green-800/20" />
                                                            )}
                                                        </div>

                                                        <div className="p-4 flex-grow grid grid-cols-2 gap-4 content-center">
                                                            <div>
                                                                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-1">Forest Project</span>
                                                                <div className="font-bold text-sm text-[#2C3325]">{forest.name}</div>
                                                                <div className="text-[10px] text-slate-500 flex items-center gap-1 mt-1">
                                                                     <MapPin className="w-3 h-3"/> {forest.location}
                                                                </div>
                                                            </div>
                                                            <div>
                                                                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-1">Contribution</span>
                                                                <div className="font-bold text-sm text-[#2C3325]">{forest.gft} Tons</div>
                                                            </div>
                                                            
                                                            {/* Satellitenlink (ENGLISH) */}
                                                            {satLink && (
                                                                <div className="col-span-2 pt-2 border-t border-dashed border-slate-200 mt-1">
                                                                    <a href={satLink} target="_blank" className="text-[10px] font-bold text-green-700 hover:underline flex items-center gap-1">
                                                                        <Satellite className="w-3 h-3"/> Live Satellite Data
                                                                    </a>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                )})}
                                            </div>
                                        </div>

                                        {/* CERT FOOTER (ENGLISH) */}
                                        <div className="pt-8 mt-4 border-t-2 border-slate-100">
                                            
                                            {/* TX Hash */}
                                            <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 mb-6 font-mono text-[10px] text-slate-500 flex flex-col sm:flex-row justify-between gap-2 items-center">
                                                <span className="font-bold text-slate-700">TX Hash:</span> 
                                                <a href={certData.blockchainURL || '#'} target="_blank" className="hover:text-gk-primary underline break-all text-center sm:text-right">
                                                    {getDisplayHash(certData)}
                                                </a>
                                            </div>
                                            
                                            <p className="text-[10px] text-slate-500 text-justify leading-relaxed mb-6">
                                                This certificate guarantees that the declared amount of CO₂ has been bound by our forest partner and is permanently stored thanks to the blockchain-based Greenkeeper® system. The buyer thus participates in voluntary emissions trading.
                                            </p>

                                            <footer className="flex flex-wrap items-end justify-between gap-6">
                                                
                                                {/* QR CODE */}
                                                <div className="flex gap-4 items-center">
                                                    <div className="w-16 h-16 bg-white border border-slate-200 p-1 rounded shrink-0 shadow-sm relative">
                                                        <img src={getQrCodeUrl()} alt="Verify QR" className="w-full h-full object-contain" />
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-[10px] font-bold text-slate-700">SCAN TO VERIFY</span>
                                                        <span className="text-[9px] text-slate-400">Authenticity Check</span>
                                                    </div>
                                                </div>

                                                {/* SDG GRID */}
                                                <div className="flex flex-col items-end gap-2">
                                                    <div className="flex gap-1 opacity-90">
                                                         <img src="https://upload.wikimedia.org/wikipedia/commons/8/87/Sustainable_Development_Goal_13.svg" className="w-8 h-8 rounded-sm" alt="SDG 13" referrerPolicy="no-referrer" />
                                                         <img src="https://upload.wikimedia.org/wikipedia/commons/a/a3/Sustainable_Development_Goal_15.svg" className="w-8 h-8 rounded-sm" alt="SDG 15" referrerPolicy="no-referrer" />
                                                         <img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Sustainable_Development_Goal_12.svg" className="w-8 h-8 rounded-sm" alt="SDG 12" referrerPolicy="no-referrer" />
                                                         <img src="https://upload.wikimedia.org/wikipedia/commons/2/25/Sustainable_Development_Goal_17.svg" className="w-8 h-8 rounded-sm" alt="SDG 17" referrerPolicy="no-referrer" />
                                                    </div>
                                                </div>
                                            </footer>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                
                {(isError || (isSuccess && status !== 'verified')) && (
                    <div className="max-w-md mx-auto text-center py-20 animate-in fade-in zoom-in">
                        <XCircle className="w-16 h-16 text-red-100 fill-red-500 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-gk-dark mb-2">{t('error_title')}</h3>
                        <p className="text-slate-500">{t('error_desc', { id: searchQuery })}</p>
                    </div>
                )}
            </div>
        </section>

      </div>
    </>
  );
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  return {
    props: {
      messages: (await import(`../locales/${locale}.json`)).default
    }
  };
}
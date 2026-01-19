import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { LanguageDropdown } from "@/components/kit/LanguageDropdown"; // Deine Komponente
import { useLocalization } from "@/hooks/useLocalization"; // Dein Hook

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false); 
  
  // Nutzung deines Hooks
  const { t } = useLocalization();
  const router = useRouter();
  const pathname = router.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll(); // Initial Check beim Laden
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll-Lock für den Body, wenn Menü offen ist
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.height = '100vh';
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.position = 'unset';
      document.body.style.width = 'unset';
      document.body.style.height = 'auto';
    }
    return () => { 
        document.body.style.overflow = 'unset'; 
        document.body.style.position = 'unset';
        document.body.style.height = 'auto';
    };
  }, [isOpen]);

  const isDarkPage = pathname.includes("/technology");

  // Container Klasse
  let containerClass = `fixed w-full top-0 transition-all duration-300 ${isOpen ? 'z-[9999]' : 'z-50'} `;
  
  if (isScrolled && !isOpen) {
      if (isDarkPage) {
          containerClass += "bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-4 shadow-lg";
      } else {
          containerClass += "bg-white/80 backdrop-blur-md border-b border-slate-100 py-4 shadow-sm";
      }
  } else {
      containerClass += "bg-transparent py-6 lg:py-8";
  }

  // Textfarben (Hinweis: 'text-gk-ink' ersetzt durch '#1a1f16' zur Sicherheit)
  const textColorClass = (isDarkPage && !isOpen) ? "text-white" : "text-[#1a1f16]";
  
  const loginButtonClass = isDarkPage 
    ? "bg-white text-slate-900 hover:bg-slate-200 shadow-white/10" 
    : "bg-[#1a1f16] text-white hover:opacity-80 shadow-black/20";

  // Navigation Links (Mapped auf deine Translation Keys aus de.json)
  const navLinks = [
    { href: "/companies", label: t("nav_companies") || "Unternehmen" },
    { href: "/projects", label: t("nav_projects") || "Projekte" },
    { href: "/owners", label: t("nav_owners") || "Waldbesitzer" },
    { href: "/registry", label: t("nav_registry") || "Register" },
    { href: "/blog", label: t("nav_blog") || "Blog" },
  ];

  return (
    <nav className={containerClass}>
      <div className="max-w-[1800px] mx-auto flex justify-between items-center px-6 lg:px-8">
        
        {/* LOGO */}
        <Link href="/" className="group z-50 relative block flex-shrink-0" onClick={() => setIsOpen(false)}>
           <div className={(isDarkPage && !isOpen) ? "brightness-0 invert" : ""}>
               {/* min-w-[150px] hinzugefügt, damit es nicht kollabiert */}
               <div className="w-auto h-8 flex items-center min-w-[120px]">
                 <Logo />
               </div>
           </div>
        </Link>

        {/* DESKTOP MENU - Hier habe ich 'xl' zu 'lg' geändert für Laptops */}
        <div className={`hidden lg:flex gap-12 text-xs uppercase tracking-[0.2em] font-bold items-center ${isDarkPage ? 'text-white/90' : 'text-[#1a1f16]/80'}`}>
          {navLinks.map((link) => (
            <Link 
              key={link.href}
              href={link.href} 
              className={`transition py-2 border-b border-transparent ${isDarkPage ? 'hover:text-white hover:border-white' : 'hover:text-[#1a1f16] hover:border-[#1a1f16]'}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* RIGHT AREA: LANGUAGE & LOGIN (DESKTOP) */}
        <div className="hidden lg:flex items-center gap-4">
            <div className={isDarkPage ? "brightness-0 invert" : ""}>
                <LanguageDropdown />
            </div>
            <Link
                href="https://platform.greenkeeper.eco/auth/login"
                className={`${loginButtonClass} px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg whitespace-nowrap ml-2`}
            >
                {t("nav_login") || "Login"}
            </Link>
        </div>

        {/* MOBILE TOGGLE */}
        <button
          className={`lg:hidden z-50 relative ${textColorClass}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          {isOpen ? <X className="w-8 h-8 text-slate-900" /> : <Menu className="w-8 h-8" />}
        </button>

        {/* MOBILE MENU OVERLAY */}
        {isOpen && (
            <div className="fixed top-0 left-0 w-screen h-[100dvh] bg-[#F2F0E9] z-40 flex flex-col justify-center items-center gap-8 lg:hidden animate-in fade-in zoom-in-95 duration-300 text-[#1a1f16] overflow-hidden">
                
                {/* Navigation Links */}
                <div className="flex flex-col items-center gap-6">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.href}
                      href={link.href} 
                      onClick={() => setIsOpen(false)} 
                      className="text-[#1a1f16] font-serif text-3xl italic hover:underline decoration-1 underline-offset-8"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                
                <hr className="w-16 border-[#1a1f16]/20 my-2" />

                {/* Mobile Language Switcher */}
                <div className="scale-125 origin-center">
                  <LanguageDropdown />
                </div>

                {/* Mobile Login Button */}
                <Link 
                    href="https://platform.greenkeeper.eco/auth/login" 
                    onClick={() => setIsOpen(false)} 
                    className="bg-[#1a1f16] text-white text-center px-10 py-3.5 rounded-xl font-semibold shadow-xl mt-4 text-lg active:scale-95 transition-transform"
                >
                    {t("nav_login") || "Login"}
                </Link>
            </div>
        )}
      </div>
    </nav>
  );
};
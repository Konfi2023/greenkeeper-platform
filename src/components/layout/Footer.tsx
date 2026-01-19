"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing"; 
import Logo from "@/components/ui/Logo"; 

export default function Footer() {
  const t = useTranslations("Footer");
  const pathname = usePathname();

  const isDarkPage = pathname.includes("/technology");

  const bgClass = isDarkPage ? "bg-slate-950" : "bg-white";
  const borderClass = isDarkPage ? "border-slate-800" : "border-slate-100";
  const titleClass = isDarkPage ? "text-white" : "text-gk-dark";
  const textClass = isDarkPage ? "text-slate-400" : "text-slate-500";
  
  return (
    <footer className={`${bgClass} pt-16 pb-8 border-t ${borderClass}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* LOGO & SLOGAN */}
          <div className="col-span-1 md:col-span-1">
            <div className="mb-6">
                <Link href="/" className="group inline-block">
                   <div className={isDarkPage ? "brightness-0 invert" : ""}>
                      <Logo className="transition-transform duration-700 " />
                   </div>
                </Link>
            </div>
            <p className={textClass + " text-sm"}>
              {t("slogan")}
            </p>
          </div>

          {/* PLATTFORM LINKS */}
          <div>
            <h4 className={`font-bold mb-4 ${titleClass}`}>{t("col_platform")}</h4>
            <ul className={`space-y-2 text-sm ${textClass}`}>
              <li><Link href="https://greenfeetoken.eco" className="hover:text-gk-primary transition">{t("link_token")}</Link></li>
              <li><Link href="http://95.217.132.243:3000/de/projects" className="hover:text-gk-primary transition">{t("link_projects")}</Link></li>
              <li><Link href="http://95.217.132.243:3000/de/technology" className="hover:text-gk-primary transition">{t("link_tech")}</Link></li>
              <li><Link href="http://95.217.132.243:3000/de/calculator" className="hover:text-gk-primary transition">{t("link_calculator")}</Link></li>
              {/* NEU: Blog Link */}
              <li><Link href="/blog" className="hover:text-gk-primary transition">Blog</Link></li>
            </ul>
          </div>

          {/* RECHTLICHES LINKS */}
          <div>
            <h4 className={`font-bold mb-4 ${titleClass}`}>{t("col_legal")}</h4>
            <ul className={`space-y-2 text-sm ${textClass}`}>
              <li><Link href="http://95.217.132.243:3000/de/imprint" className="hover:text-gk-primary transition">{t("link_imprint")}</Link></li>
              <li><Link href="http://95.217.132.243:3000/de/privacy" className="hover:text-gk-primary transition">{t("link_privacy")}</Link></li>
              <li><Link href="http://95.217.132.243:3000/de/terms" className="hover:text-gk-primary transition">{t("link_terms")}</Link></li>
            </ul>
          </div>

          {/* KONTAKT */}
          <div>
            <h4 className={`font-bold mb-4 ${titleClass}`}>{t("col_contact")}</h4>
            
            {/* Link zum Formular */}
            <Link href="/contact" className="block mb-3 text-gk-accent font-bold hover:underline">
              {t("link_contact_form")}
            </Link>
            
            <p className={`${textClass} text-sm mt-2`}>
              Schumannstraße 2<br />
              81679 München
            </p>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className={`border-t ${borderClass} pt-8 flex flex-col md:flex-row justify-between items-center text-xs ${textClass}`}>
          <p>&copy; {new Date().getFullYear()} greenkeeper GmbH. {t("rights")}</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="https://www.linkedin.com/company/100925703" className="hover:text-gk-primary transition">LinkedIn</a>
            <a href="https://www.instagram.com/greenkeeper.eco/" className="hover:text-gk-primary transition">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
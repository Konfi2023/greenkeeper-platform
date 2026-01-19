import { FC } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useLocalization } from "@/hooks/useLocalization";
import { useAuth } from "@/hooks/useAuth";
import { 
  LayoutDashboard, 
  Trees, 
  Megaphone, 
  Settings, 
  LogOut, 
  X,
  ScrollText,
  FileText
} from "lucide-react";
import Logo from "@/components/ui/Logo";
import { SidebarLanguageSwitcher } from "./SidebarLanguageSwitcher";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { t } = useLocalization();
  const { pathname } = useRouter();
  const { logout } = useAuth();

  const menuItems = [
    { 
      href: "/dashboard", 
      icon: LayoutDashboard, 
      label: t("Navigation.dashboard") || "Meine Projekte" 
    },
    { 
      href: "/dashboard/charge", 
      icon: Trees, 
      label: t("Navigation.forest_projects") || "Waldprojekte" 
    },
    { 
      href: "/dashboard/transactions", 
      icon: ScrollText, 
      label: t("Navigation.transactions") || "Transaktionen" 
    },
    { 
      href: "/dashboard/invoices", 
      icon: FileText, 
      label: t("Navigation.invoices") || "Rechnungen" 
    },
    { 
      href: "/dashboard/marketing", 
      icon: Megaphone, 
      label: t("Navigation.marketing") || "Marketing-Hub" 
    },
  ];

  const bottomItems = [
    { 
      href: "/dashboard/settings", 
      icon: Settings, 
      label: t("Navigation.settings") || "Einstellungen" 
    },
  ];

  // Helper für sauberen Code
  const isActive = (path: string) => pathname === path;

  // DESIGN: Hier ist die Änderung für "dezenter"
  const getItemClass = (active: boolean) => `
    flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm
    ${active 
      ? "bg-gk-primary/10 text-gk-primary font-bold" // <--- NEU: Dezent & farbig
      : "text-slate-500 font-medium hover:bg-slate-50 hover:text-gk-dark"
    }
  `;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-white border-r border-slate-100 z-50 transition-transform duration-300 ease-in-out
        flex flex-col
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        
        {/* HEADER: LOGO */}
        <div className="h-24 flex items-center px-6 border-b border-slate-50 justify-between shrink-0">
          <Link href="/dashboard">
             <div className="scale-75 origin-left cursor-pointer">
                <Logo />
             </div>
          </Link>
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-gk-dark">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* MAIN NAVIGATION */}
        <nav className="flex-1 px-4 py-8 space-y-1 overflow-y-auto">
          <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 ml-1">
            {t("Navigation.menu") || "Menu"}
          </p>
          
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={onClose}>
              <div className={getItemClass(isActive(item.href))}>
                <item.icon className={`w-5 h-5 ${isActive(item.href) ? "text-gk-primary" : "text-slate-400 group-hover:text-gk-dark"}`} />
                {item.label}
              </div>
            </Link>
          ))}
        </nav>

        {/* FOOTER */}
        <div className="p-4 border-t border-slate-50 space-y-2 bg-slate-50/30 shrink-0">
          
          <SidebarLanguageSwitcher />

          <div className="my-2 border-t border-slate-200/50 mx-2" />

          {bottomItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={onClose}>
              <div className={getItemClass(isActive(item.href))}>
                <item.icon className={`w-5 h-5 ${isActive(item.href) ? "text-gk-primary" : "text-slate-400"}`} />
                {item.label}
              </div>
            </Link>
          ))}
          
          <button 
            onClick={() => {
                logout();
                window.location.replace("/auth/login");
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm text-slate-400 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="w-5 h-5" />
            {t("Navigation.logout") || "Logout"}
          </button>
        </div>
      </aside>
    </>
  );
};
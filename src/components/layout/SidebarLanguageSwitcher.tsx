import { useRouter } from "next/router";
import { Globe, Check } from "lucide-react";
import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";

export const SidebarLanguageSwitcher = () => {
  const { locale, pathname, asPath, query, push } = useRouter();

  // Funktion zum Wechseln der Sprache
  const changeLanguage = (newLocale: string) => {
    // Next.js Routing-Magie: Wir pushen dieselbe Seite, aber mit neuer Locale
    push({ pathname, query }, asPath, { locale: newLocale });
  };

  const languages = [
    { code: "de", label: "Deutsch" },
    { code: "en", label: "English" },
  ];

  const currentLangLabel = languages.find((l) => l.code === locale)?.label || "Deutsch";

  return (
    <div className="relative w-full">
      <Menu as="div" className="relative w-full">
        <Menu.Button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm text-slate-500 hover:bg-slate-50 hover:text-gk-dark group text-left">
          <Globe className="w-5 h-5 group-hover:text-gk-primary transition-colors" />
          <span className="flex-1"><span className="text-gk-dark font-bold">{currentLangLabel}</span></span>
        </Menu.Button>
        
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          {/* Das Menü klappt nach OBEN auf (bottom-full), weil es unten in der Sidebar ist */}
          <Menu.Items className="absolute bottom-full left-0 mb-2 w-full origin-bottom-left divide-y divide-slate-100 rounded-xl bg-white shadow-lg ring-1 ring-black/5 focus:outline-none overflow-hidden z-50">
            <div className="p-1">
              {languages.map((lang) => (
                <Menu.Item key={lang.code}>
                  {({ active }) => (
                    <button
                      onClick={() => changeLanguage(lang.code)}
                      className={`${
                        active ? "bg-gk-primary/10 text-gk-dark" : "text-slate-600"
                      } group flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-sm transition-colors`}
                    >
                      <span className="font-medium">{lang.label}</span>
                      {locale === lang.code && (
                        <Check className="w-4 h-4 text-gk-primary" />
                      )}
                    </button>
                  )}
                </Menu.Item>
              ))}
            </div>
          </Menu.Items>
        </Transition>
      </Menu>
    </div>
  );
};
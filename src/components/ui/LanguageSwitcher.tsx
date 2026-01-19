import { useRouter } from "next/router";
import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { Globe, Check } from "lucide-react";

const LANGUAGES = [
  { code: "de", label: "DE" },
  { code: "en", label: "EN" },
  { code: "hr", label: "HR" },
  { code: "bs", label: "BS" },
  { code: "el", label: "EL" },
  { code: "fr", label: "FR" },
];

export default function LanguageSwitcher() {
  const { locale, push, pathname, query, asPath } = useRouter();

  const changeLanguage = (newLocale: string) => {
    push({ pathname, query }, asPath, { locale: newLocale });
  };

  const currentLang = LANGUAGES.find((l) => l.code === locale) || LANGUAGES[0];

  return (
    <div className="relative z-50 text-left">
      <Menu as="div" className="relative inline-block text-left">
        <div>
          <Menu.Button className="flex items-center gap-2 text-sm font-bold uppercase hover:opacity-70 transition-opacity">
            <Globe className="w-5 h-5" />
            <span>{currentLang.label}</span>
          </Menu.Button>
        </div>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <Menu.Items className="absolute right-0 mt-2 w-24 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
            <div className="px-1 py-1">
              {LANGUAGES.map((lang) => (
                <Menu.Item key={lang.code}>
                  {({ active }) => (
                    <button
                      onClick={() => changeLanguage(lang.code)}
                      className={`${
                        active ? "bg-gk-primary/10 text-gk-dark" : "text-gray-900"
                      } group flex w-full items-center justify-between rounded-md px-2 py-2 text-sm uppercase`}
                    >
                      {lang.label}
                      {locale === lang.code && (
                        <Check className="w-3 h-3 text-gk-primary" />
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
}
import { useRef, useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import { useLocalization } from "@/hooks/useLocalization";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import Link from "next/link";
import clsx from "clsx";
import { apiHelper } from "@/helpers/apiDataHelper/apiHelper";

const languages = ["en", "de"];

export const LanguageDropdown = () => {
  const { t, switchLanguage } = useLocalization();
  const {
    locale: currentLocale,
    pathname,
    query,
    replace,
    reload,
  } = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isResponsiveOpen, setIsRespnsiveOpen] = useState(false);
  const ref = useRef(null);

  const isActiveLanguage = (currentLanguage: string) =>
    currentLanguage === currentLocale;

  function handleToggle() {
    setIsOpen(!isOpen);
  }

  function handleNavigate(locale: string) {
    if (locale !== currentLocale) {
      switchLanguage(locale as "en" | "de").then();
      replace(
        apiHelper(`/${locale}${pathname}`, query),
        apiHelper(`/${locale}${pathname}`, query),
        {
          locale,
          shallow: true,
        },
      );
    }
  }

  return (
    <div
      // @ts-ignore
      ref={ref}
      className={"w-fit relative"}
    >
      <div className={"hidden max-tablet:block"}>
        <Trigger
          currentLocale={currentLocale as string}
          handler={() => setIsRespnsiveOpen(true)}
        />
      </div>

      <div
        className={
          "fixed inset-0 m-auto bg-[#0000005C] hidden max-tablet:block"
        }
        style={{
          display: isResponsiveOpen ? "block" : "none",
        }}
      >
        <div
          className={"w-100 h-full flex justify-center items-center"}
          style={{ opacity: isResponsiveOpen ? 1 : 0 }}
        >
          <div
            className={"w-100 max-w-[300px] bg-white rounded-[20px] px-2 py-3"}
          >
            <div className={"w-100 flex flex-row justify-between"}>
              <div />

              <p className={"text-md font-semibold text-black"}>
                {t("change_language")}
              </p>

              <Image
                src={"/assets/icon/close.svg"}
                alt={"close"}
                width={24}
                height={24}
                onClick={() => setIsRespnsiveOpen(false)}
              />
            </div>
            <div className={"w-100 flex flex-col mt-2"}>
              {languages.map((item, index) => (
                <div
                  key={`${item}-${index}`}
                  className={
                    "w-100 text-black font-semibold flex items-center uppercase justify-start px-2 py-3 cursor-pointer rounded-xl  hover:bg-[#FCF8F5]"
                  }
                  style={{
                    backgroundColor:
                      item === currentLocale ? "#FCF8F5" : "transparent",
                  }}
                  onClick={() => {
                    handleNavigate(item);
                    setIsRespnsiveOpen(false);
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Popover className={"relative max-tablet:hidden"}>
        <PopoverButton
          className={
            "flex items-center justify-center gap-1 px-4 py-2 outline-0"
          }
        >
          <p className="text-md font-semibold text-white uppercase">{currentLocale}</p>

          <ChevronDownIcon className={"size-5 text-white/80"} />
        </PopoverButton>
        <PopoverPanel
          className={
            "absolute right-0 top-full z-10 mt-3 w-screen max-w-[150px] overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5 transition data-[closed]:translate-y-1 data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150 data-[enter]:ease-out data-[leave]:ease-in"
          }
        >
          <div className={"w-full p-3"}>
            {languages.map((language) => (
              <div
                key={language}
                className={clsx(
                  "block rounded-lg py-2 px-3 transition hover:bg-dark/5 cursor-pointer",
                  isActiveLanguage(language) && "bg-dark/5",
                )}
                onClick={() => {
                  handleNavigate(language);
                  setIsOpen(false);
                }}
              >
                <p className="font-semibold text-dark uppercase">{language}</p>
              </div>
            ))}
          </div>
        </PopoverPanel>
      </Popover>

      {/*<div*/}
      {/*  className={*/}
      {/*    "flex flex-col bg-white absolute left-[-50%] w-[120px] p-3 mt-1 shadow-[3px_14px_13px_0_#10101057] rounded-[20px] max-tablet:hidden"*/}
      {/*  }*/}
      {/*  style={{ opacity: isOpen ? 1 : 0 }}*/}
      {/*>*/}
      {/*  {items.map(*/}
      {/*    (item, index) =>*/}
      {/*      isOpen && (*/}
      {/*        <div*/}
      {/*          key={`${index}-${item}`}*/}
      {/*          className={*/}
      {/*            "w-100 text-black flex items-center justify-start px-2 py-1 cursor-pointer rounded-xl  hover:bg-[#FCF8F5]"*/}
      {/*          }*/}
      {/*          style={{*/}
      {/*            backgroundColor:*/}
      {/*              item === currentLocale ? "#FCF8F5" : "transparent",*/}
      {/*          }}*/}
      {/*        >*/}
      {/*          <div*/}
      {/*            onClick={() => {*/}
      {/*              handleNavigate(item);*/}
      {/*              setIsOpen(false);*/}
      {/*            }}*/}
      {/*            className={"w-100 uppercase text-md text-black font-semibold"}*/}
      {/*          >*/}
      {/*            {item}*/}
      {/*          </div>*/}
      {/*        </div>*/}
      {/*      ),*/}
      {/*  )}*/}
      {/*</div>*/}
    </div>
  );
};

const Trigger = ({
  currentLocale,
  handler,
}: {
  currentLocale: string;
  handler: () => void;
  className?: string;
}) => {
  return (
    <div
      className={"flex items-center justify-center px-1 cursor-pointer"}
      onClick={handler}
    >
      <p className={"text-md font-semibold text-black uppercase"}>{currentLocale}</p>

      <Image
        src={"/assets/icon/arrow-down-black.svg"}
        alt={"arrow-down-black"}
        width={20}
        height={20}
      />
    </div>
  );
};

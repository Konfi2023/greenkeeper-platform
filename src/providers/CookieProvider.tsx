// components
import { Collapse } from "@/components/kit/Collapse";
import { Switch } from "@/components/kit/Switch";
import Image from "next/image";
import { Row } from "@/components/kit/Row";
// hooks
import { useEffect, useState } from "react";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { useLocalization } from "@/hooks/useLocalization";
import { useCookies } from "react-cookie";
// types
import type { FC, PropsWithChildren } from "react";

export const PHProvider: FC<PropsWithChildren> = (props) => {
  const { children } = props;
  const { t } = useLocalization();
  const [cookies, setCookies] = useCookies(["cookies_consent"]);
  const [state, setState] = useState({
    isOpen: false,
    showFooter: false,
  });
  const [options, setOptions] = useState({
    strictly_necessary_cookies: "always active",
    performance_cookies_first_party: "always active",
    performance_cookies_third_party: true,
    functional_cookies: true,
    targeting_cookies: true,
  });
  const {
    targeting_cookies,
    performance_cookies_third_party,
    functional_cookies,
  } = options;
  const CookieMaxAge = 60 * 60 * 24 * 7;

  const shouldShowAcceptAll =
    targeting_cookies && functional_cookies && performance_cookies_third_party;

  useLockBodyScroll(state.isOpen);

  function handleAllowAll() {
    setCookies("cookies_consent", "allow_all");
    console.log(
      window.gtag("consent", "update", {
        ad_storage: "granted",
        analytics_storage: "granted",
      })
    );

    window.gtag("consent", "update", {
      ad_storage: "granted",
      analytics_storage: "granted",
    });
    handleHideFooter();
  }

  function handleShowFooter() {
    setState((s) => ({ ...s, showFooter: true }));
  }

  function handleHideFooter() {
    setState((s) => ({ ...s, showFooter: false }));
  }

  function handleOpenModal() {
    setState((s) => ({ ...s, isOpen: true }));
  }

  function handleCloseModal() {
    setState((s) => ({ ...s, isOpen: false }));
  }

  function handleAcceptAll() {
    setCookies("cookies_consent", "accept_all", { maxAge: CookieMaxAge });
    handleCloseModal();
  }

  function handleAcceptCustomized() {
    setCookies("cookies_consent", JSON.stringify(options), {
      maxAge: CookieMaxAge,
    });
    handleCloseModal();
  }

  const COOKIE_ITEMS = [
    {
      title: "cookies_modal_item_title_1",
      description: "cookies_modal_item_description_1",
      action: { type: "text", key: "strictly_necessary_cookies" },
    },
    {
      title: "cookies_modal_item_title_2",
      description: "cookies_modal_item_description_2",
      action: { type: "text", key: "performance_cookies_first_party" },
    },
    {
      title: "cookies_modal_item_title_3",
      description: "cookies_modal_item_description_3",
      action: { type: "switch", key: "performance_cookies_third_party" },
    },
    {
      title: "cookies_modal_item_title_4",
      description: "cookies_modal_item_description_4",
      action: { type: "switch", key: "functional_cookies" },
    },
    {
      title: "cookies_modal_item_title_5",
      description: "cookies_modal_item_description_5",
      action: { type: "switch", key: "targeting_cookies" },
    },
  ];

  const ModalHeader = () => (
    <div
      className={
        "w-100 flex items-center justify-between sticky top-0 bg-white py-4 border-b"
      }
    >
      <h1 className={"text-2xl text-black font-bold max-tablet:text-xl"}>
        {t("cookies_modal_header_title")}
      </h1>

      <Image
        src={"/assets/icon/close.svg"}
        alt={"close"}
        width={24}
        height={24}
        onClick={handleCloseModal}
      />
    </div>
  );
  const ModalTopParagraph = () => (
    <div className={"my-2"}>
      <p className={"text-md text-black font-light text-justify my-1"}>
        {t("cookies_modal_description_1")}
      </p>
      <p className={"text-md text-black font-light text-justify my-1"}>
        {t("cookies_modal_description_2")}
      </p>

      {shouldShowAcceptAll && (
        <div
          onClick={handleAcceptAll}
          className={
            "px-4 py-2 bg-[#99B67C] text-white w-fit mt-4 cursor-pointer rounded-[20px]"
          }
        >
          {t("accept_all")}
          <span className={"ml-1"}>🍪</span>
        </div>
      )}
    </div>
  );

  useEffect(() => {
    if (!cookies.cookies_consent) {
      handleShowFooter();
    } else {
      handleHideFooter();
    }
  }, [cookies.cookies_consent]);

  return (
    <>
      <div className={"relative w-100 h-full"}>
        {state.isOpen && (
          <div
            className={
              "fixed inset-0 m-auto bg-[#0000005C] z-[999999] flex items-center justify-center overflow-scroll"
            }
          >
            <div className={"h-100 w-100 max-w-[800px] py-4 px-2"}>
              <div
                className={
                  "w-100 h-full bg-white rounded-2xl p-4 pt-0 overflow-scroll"
                }
              >
                <ModalHeader />

                <ModalTopParagraph />

                <div className={"my-2"}>
                  <h2
                    className={
                      "text-xl text-black font-semibold my-1 max-tablet:text-lg"
                    }
                  >
                    {t("cookies_modal_items_title")}
                  </h2>

                  <div className={"flex flex-col my-1"}>
                    {COOKIE_ITEMS.map(({ action, ...other }, index) => (
                      <Collapse
                        key={index}
                        {...other}
                        action={
                          action.type === "switch" ? (
                            <div
                              onClick={(e) => {
                                e.stopPropagation();
                                if (action.type === "switch") {
                                  setOptions((options) => ({
                                    ...options,
                                    // @ts-ignore
                                    [action.key]: !options[action.key],
                                  }));
                                }
                              }}
                            >
                              <Switch
                                // @ts-ignore
                                checked={options[action.key]}
                              />
                            </div>
                          ) : (
                            <p
                              className={
                                "text-md font-bold text-[#99B67C] max-tablet:text-xs max-tablet:font-semibold"
                              }
                            >
                              {t("always_active")}
                            </p>
                          )
                        }
                      />
                    ))}
                  </div>
                  <div
                    onClick={handleAcceptCustomized}
                    className={
                      "px-4 py-2 bg-[#99B67C] text-white w-fit ml-auto mt-4 cursor-pointer rounded-[20px]"
                    }
                  >
                    {t("confirm_cookies_customization")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {children}
      <div
        className={
          "fixed bottom-0 w-full py-4 bg-[#99B67C] z-[999999] shadow-[3px_4px_14px_0px_#10101030]"
        }
        style={{ bottom: state.showFooter ? 0 : "-100%" }}
      >
        <Row>
          <div
            className={
              "w-100 h-100 flex items-center justify-between gap-4 max-tablet:flex-col"
            }
          >
            <div className={"flex flex-col"}>
              <h3 className={"text-white text-lg font-semibold"}>
                {t("cookies_footer_title")}
              </h3>
              <p className={"text-white text-xs font-light"}>
                {t("cookies_footer_description")}
              </p>
            </div>
            <div className={"flex flex-col gap-2"}>
              <div
                onClick={handleAllowAll}
                className={
                  "bg-white py-2 w-[150px] text-[#99B67C] text-center cursor-pointer"
                }
              >
                {t("allow_all")}
              </div>
              <div
                className={
                  "text-white underline text-sm cursor-pointer transition-all"
                }
                onClick={() => {
                  handleOpenModal();
                  handleHideFooter();
                }}
              >
                {t("cookies_preferences")}
              </div>
            </div>
          </div>
        </Row>
      </div>
    </>
  );
};

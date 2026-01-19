import { Row } from "@/components/kit/Row";
import Image from "next/image";
import { useState } from "react";
import { NavbarItems } from "@/mock/navbar";
import Link from "next/link";
import { useLocalization } from "@/hooks/useLocalization";
import { useIsOffset } from "@/hooks/useIsOffset";
import { LanguageDropdown } from "@/components/kit/LanguageDropdown";
import {
  Bars3Icon,
  ChevronDownIcon,
  XMarkIcon,
} from "@heroicons/react/16/solid";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/router";
import { useGetProfileQuery } from "@/redux/api-slices/api";
import {
  Button,
  Popover,
  PopoverButton,
  PopoverPanel,
} from "@headlessui/react";
import { Skeleton } from "@/components/kit/Skeleton";

export const BurgerMenu = () => {
  const { t } = useLocalization();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const [showPopover, setShowPopover] = useState(false);
  const { push, replace } = useRouter();
  const isFixed = useIsOffset();
  const {
    data: profile,
    isLoading: isProfileLoading,
    isError,
  } = useGetProfileQuery({}, { skip: !isAuthenticated });

  // @ts-ignore
  const userNameAbbr = `${profile?.profile?.user?.name.substring(0, 1).toUpperCase()}${profile?.profile?.user?.lastName.substring(0, 1).toUpperCase()}`;

  function handleShowAccountPopover() {
    setShowPopover(true);
  }
  function handleCloseAccountPopover() {
    setShowPopover(false);
  }
  function handelNavigateToLogin() {
    push("/auth/login");
  }

  function handleLogout() {
    logout();
    replace("/auth/login");
  }

  function handleOpenMenu() {
    setIsMenuOpen(true);
  }

  function handleCloseMenu() {
    setIsMenuOpen(false);
  }

  return (
    <div className={"w-full min-[800px]:hidden"}>
      <div
        className={`w-full h-[72px] fixed top-0 z-[9998] flex items-center justify-center ${isFixed ? "backdrop-blur-[3.5px] shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] bg-[#99B67C]/30" : "bg-white"}`}
      >
        <div className={"w-full"}>
          <Row>
            <div className={"flex items-center flex-row justify-between px-4"}>
              <Bars3Icon className={"size-6"} onClick={handleOpenMenu} />

              <div className={"flex flex-row items-center gap-2"}>
                {isAuthenticated && !isError ? (
                  <Popover className={"relative"}>
                    {isProfileLoading ? (
                      <div className={"w-20 h-10"}>
                        <Skeleton
                          width={"80px"}
                          height={"40px"}
                          className={"rounded-full"}
                        />
                      </div>
                    ) : (
                      <PopoverButton
                        className={
                          "flex items-center justify-center gap-1 border border-primary px-4 py-2 rounded outline-0"
                        }
                        onClick={handleShowAccountPopover}
                      >
                        <p>{userNameAbbr}</p>

                        <ChevronDownIcon className={"size-5 text-dark"} />
                      </PopoverButton>
                    )}
                    {showPopover && (
                      <PopoverPanel className="absolute right-0 top-full z-10 mt-3 w-screen max-w-[150px] overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5 transition data-[closed]:translate-y-1 data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150 data-[enter]:ease-out data-[leave]:ease-in">
                        <div className={"w-full p-3"}>
                          <Link
                            className="block rounded-lg py-2 px-3 transition hover:bg-dark/5"
                            href="/dashboard"
                            onClick={handleCloseAccountPopover}
                          >
                            <p className="font-semibold text-dark">
                              {t("dashboard")}
                            </p>
                          </Link>
                          <Link
                            className="block rounded-lg py-2 px-3 transition hover:bg-dark/5"
                            href="/dashboard/profile"
                            onClick={handleCloseAccountPopover}
                          >
                            <p className="font-semibold text-dark">
                              {t("dashboard_edit_profile")}
                            </p>
                          </Link>
                          <Link
                            className="block rounded-lg py-2 px-3 transition hover:bg-dark/5"
                            href="/dashboard/transactions"
                            onClick={handleCloseAccountPopover}
                          >
                            <p className="font-semibold text-dark">
                              {t("dashboard_transactions")}
                            </p>
                          </Link>
                          <div
                            className="block rounded-lg py-2 px-3 transition hover:bg-dark/5"
                            onClick={handleLogout}
                          >
                            <p className="font-semibold text-dark">
                              {t("dashboard_logout")}
                            </p>
                          </div>
                        </div>
                      </PopoverPanel>
                    )}
                  </Popover>
                ) : (
                  <div className={"flex flex-row items-center gap-1"}>
                    <Button
                      onClick={handelNavigateToLogin}
                      className={"py-2 px-6 bg-dark text-white rounded"}
                    >
                      {t("login")}
                    </Button>
                  </div>
                )}
                <Link href={process.env.NEXT_PUBLIC_HEADER_DOMAIN || 'https://www.greenkeeper.eco/'}>
                  <Image
                    src={"/assets/green-keeper-logo.svg"}
                    alt={"greenkeeper"}
                    width={40}
                    height={40}
                    className={"w-[40px] h-[40px]"}
                  />
                </Link>
              </div>
            </div>
          </Row>
        </div>
      </div>
      {isMenuOpen && (
        <div className={"w-full fixed inset-0 z-[9999] h-full bg-[#FCF8F5]"}>
          <Row classNames={"h-full"}>
            <div
              className={
                "h-full relative top-[24px] px-4 flex flex-col justify-start"
              }
            >
              <div className={"flex items-center flex-row justify-between"}>
                <XMarkIcon className={"size-5"} onClick={handleCloseMenu} />

                <div className={"flex flex-row items-center gap-2"}>
                  <LanguageDropdown />

                  <Image
                    src={"/assets/green-keeper-logo.svg"}
                    alt={"greenkeeper"}
                    width={40}
                    height={40}
                    className={"w-[40px] h-[40px]"}
                  />
                </div>
              </div>

              <div className={"w-full flex flex-col mt-6"}>
                {NavbarItems.filter(({ showInMenu }) => showInMenu).map(
                  ({ target, title }, index) => (
                    <Link href={target} key={index} onClick={handleCloseMenu}>
                      <div className={"py-3"}>
                        <p className={"text-black text-lg font-semibold"}>
                          {t(title).toUpperCase()}
                        </p>
                      </div>
                    </Link>
                  ),
                )}
              </div>

              <p
                className={
                  "w-full text-[#99B67C] font-medium text-lg text-center mt-auto mb-[64px]"
                }
              >
                {t("greenkeeper")}
              </p>
            </div>
          </Row>
        </div>
      )}
    </div>
  );
};

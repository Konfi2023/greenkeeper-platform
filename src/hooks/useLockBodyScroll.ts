import { useEffect } from "react";

export const useLockBodyScroll = (condition: boolean) => {
  const isCsr = typeof window !== "undefined" && document;

  function handleLockBodyScroll() {
    if (isCsr) {
      document.body.style.overflow = "hidden";
      document.body.style.height = "100vh";
    }
  }

  function handleUnlockBodyScroll() {
    if (isCsr) {
      document.body.style.overflow = "auto";
      document.body.style.height = "auto";
    }
  }

  useEffect(() => {
    if (condition) handleLockBodyScroll();
    else handleUnlockBodyScroll();
  }, [condition]);
};

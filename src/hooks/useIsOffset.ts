import { useCallback, useEffect, useState } from "react";

export const useIsOffset: () => boolean = () => {
  const [isOffset, setIsOffset] = useState(false);
  const setOffset = useCallback(() => {
    if (window.pageYOffset > 120) {
      setIsOffset(true);
    } else {
      setIsOffset(false);
    }
  }, []);

  useEffect(() => {
    if (!window) return;
    window.addEventListener("scroll", setOffset, { passive: true });
  }, []);

  return isOffset;
};

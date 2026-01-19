export const BREAK_POINTS = {
  xs: "xs",
  sm: "sm",
  md: "md",
  lg: "lg",
  xl: "xl",
  xxlg: "xxlg",
};

import { useEffect, useState } from "react";

export const useResponsive = () => {
  const [currentMediaQuery, setCurrentMediaQuery] = useState("xs");
  const [windowSize, setWindowSize] = useState(null);
  const isMobileTablet = ["sm", "xs"].includes(currentMediaQuery);
  useEffect(() => {
    const detectMediaQuery = () => {
      if (typeof window != "undefined") {
        if (window.innerWidth) {
          if (window.innerWidth >= 1880) {
            setCurrentMediaQuery(BREAK_POINTS.xxlg);
          } else if (window.innerWidth < 1880 && window.innerWidth >= 1440) {
            setCurrentMediaQuery(BREAK_POINTS.xl);
          } else if (window.innerWidth < 1440 && window.innerWidth >= 1024) {
            setCurrentMediaQuery(BREAK_POINTS.lg);
          } else if (window.innerWidth < 1024 && window.innerWidth >= 768) {
            setCurrentMediaQuery(BREAK_POINTS.md);
          } else if (window.innerWidth < 768 && window.innerWidth >= 425) {
            setCurrentMediaQuery(BREAK_POINTS.sm);
          } else {
            setCurrentMediaQuery(BREAK_POINTS.xs);
          }
        }
      }
    };
    if (typeof window !== "undefined") {
      detectMediaQuery();
      window.addEventListener("resize", detectMediaQuery);
    }
    return () => window.removeEventListener("resize", detectMediaQuery);
  }, []);
  return {
    currentMediaQuery,
    windowSize,
    isMobileTablet,
  };
};

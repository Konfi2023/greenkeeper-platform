import { useEffect } from "react";

export function useOnClickOutside(ref: any, handler: (param: any) => void) {
  useEffect(() => {
    const listener = (event: any) => {
      return !ref.current || ref.current.contains(event.target)
        ? null
        : handler(event);
    };

    document.addEventListener("click", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("click", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
}

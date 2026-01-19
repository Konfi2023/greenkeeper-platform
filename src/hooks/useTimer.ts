import { useEffect, useMemo, useState } from "react";

export const useTimer = (DEFAULT_TIME_VALUE = 120) => {
  const [timer, setTimer] = useState(DEFAULT_TIME_VALUE);
  const [shouldTrigger, setShouldTrigger] = useState(false);

  useEffect(() => {
    if (!shouldTrigger) return;
    const interval = setInterval(() => {
      setTimer((t) => {
        if (t > 0) {
          return t - 1;
        }
        return 0;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timer, shouldTrigger]);

  function trigger() {
    setShouldTrigger(true);
  }

  const isTimeUp = useMemo(() => timer === 0, [timer]);

  return { timer, trigger, isTimeUp };
};

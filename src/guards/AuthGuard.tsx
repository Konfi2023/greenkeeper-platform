import type { FC, PropsWithChildren } from "react";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/router";
import { LoadingScreen } from "@/components/kit/LoadingScreen";

export const AuthGuard: FC<PropsWithChildren> = (props) => {
  const { children } = props;
  const { isAuthenticated, isInitialized } = useAuth();
  const { pathname, replace } = useRouter();
  const [requestedLocation, setRequestedLocation] = useState<string | null>(null);

  useEffect(() => {
    if (isInitialized && !isAuthenticated) {
      if (pathname !== requestedLocation) {
        setRequestedLocation(pathname);
      }
      replace("/auth/login");
    }
    
    if (isAuthenticated && requestedLocation && pathname !== requestedLocation) {
      setRequestedLocation(null);
      replace(requestedLocation);
    }
  }, [isAuthenticated, isInitialized, pathname, requestedLocation, replace]);

  if (!isInitialized) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return null;
  }

  return <div className="w-full min-h-full">{children}</div>;
};
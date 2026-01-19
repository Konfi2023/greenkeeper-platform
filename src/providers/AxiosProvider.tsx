import { FC, PropsWithChildren } from "react";
import { useRouter } from "next/router";
import { api } from "@/services/api";
import { getSession } from "@/utils/jwt";

export const AxiosProvider: FC<PropsWithChildren> = (props) => {
  const { children } = props;

  const { locale } = useRouter();

  api.defaults.headers.ln = (locale as string) || "de";
  api.defaults.headers.lt = getSession();

  return <>{children}</>;
};

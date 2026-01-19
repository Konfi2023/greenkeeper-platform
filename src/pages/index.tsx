// pages/index.tsx
import { GetStaticPropsContext } from "next";
import { useEffect } from "react";
import { useRouter } from "next/router";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/login"); // oder "/auth/login", falls du kein Alias willst
  }, [router]);

  return null;
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  return {
    props: {
      messages: (await import(`../locales/${locale}.json`)).default,
    },
  };
}

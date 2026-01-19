import Head from "next/head";
import { GetStaticPropsContext } from 'next';
import { SignUpForm } from "@/forms/SignUpForm";

export default function SignUpPage() {
  return (
    <>
      <Head>
        <title>Registrieren | Greenkeeper</title>
      </Head>
      
      <div className="w-full flex items-center justify-center py-20">
        <SignUpForm />
      </div>
    </>
  );
}

// DER WICHTIGSTE TEIL:
export async function getStaticProps({ locale }: GetStaticPropsContext) {
  return {
    props: {
      // Wir müssen 2 Ordner hoch (../../), um zu "src/locales" zu kommen
      messages: (await import(`../../locales/${locale}.json`)).default
    }
  };
}
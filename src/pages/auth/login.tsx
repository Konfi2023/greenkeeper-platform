import Head from "next/head";
import { GetStaticPropsContext } from 'next';
import { LoginForm } from "@/forms/LoginForm";

export default function LoginPage() {
  return (
    <>
      <Head>
        <title>Login | Greenkeeper</title>
      </Head>
      
      {/* 
         ÄNDERUNG: 'min-h-screen' hinzugefügt. 
         Das zwingt diesen Bereich, mindestens so hoch wie der Bildschirm zu sein.
         Dadurch rutscht der Footer unter den sichtbaren Bereich ("below the fold").
      */}
      <div className="w-full min-h-screen flex items-center justify-center py-20">
        <LoginForm />
      </div>
    </>
  );
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  return {
    props: {
      messages: (await import(`../../locales/${locale}.json`)).default
    }
  };
}
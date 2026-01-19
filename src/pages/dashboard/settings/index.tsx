import Head from "next/head";
import { GetStaticPropsContext } from 'next';
import { useLocalization } from "@/hooks/useLocalization";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProfileForm } from "@/forms/ProfileForm";

export default function SettingsPage() {
  const { t } = useLocalization();

  return (
    <DashboardLayout>
      <Head>
        <title>{t("Navigation.settings") || "Einstellungen"} | Greenkeeper</title>
      </Head>
      
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gk-dark mb-8">
            {t("Navigation.settings") || "Einstellungen"}
        </h1>
        
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            {/* Wir nutzen hier das existierende Profil-Formular */}
            <ProfileForm />
        </div>
      </div>
    </DashboardLayout>
  );
}

// WICHTIG: Damit Übersetzungen geladen werden können
export async function getStaticProps({ locale }: GetStaticPropsContext) {
  return {
    props: {
      // Pfad: 3 Ebenen hoch von /pages/dashboard/settings/ zu /src/locales
      messages: (await import(`../../../locales/${locale}.json`)).default
    }
  };
}
import { FC, PropsWithChildren } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useRouter } from "next/router";

export const AppLayout: FC<PropsWithChildren> = ({ children }) => {
  const { pathname } = useRouter();
  
  // Prüfen, ob wir im Dashboard sind
  const isDashboard = pathname.includes("/dashboard");

  return (
    <div className="flex flex-col min-h-screen font-sans text-gk-dark bg-white">
      
      {/* HEADER NUR ANZEIGEN, WENN NICHT DASHBOARD */}
      {!isDashboard && <Header />}

      {/* 
         Im Dashboard macht das DashboardLayout das Padding (pt-24 war für den fixen Header).
         Daher nehmen wir das Padding raus, wenn wir im Dashboard sind.
      */}
      <main className={`flex-grow w-full ${!isDashboard ? 'pt-24' : ''}`}>
        {children}
      </main>

      {!isDashboard && <Footer />}
    </div>
  );
};
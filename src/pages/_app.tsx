import "@/styles/globals.css";
// CSS für Kalender
import "react-multi-date-picker/styles/colors/green.css";
import "react-multi-date-picker/styles/layouts/mobile.css";

import type { AppProps } from "next/app";
import { Manrope } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';
import { useRouter } from "next/router";
import { Provider } from "react-redux";
import { store } from "@/redux/redux-store";
import { AuthProvider } from "@/providers/AuthProvider";
import { SnackbarProvider } from "notistack";
import { AppLayout } from "@/components/layout/AppLayout";

// --- NEU: Context Provider importieren ---
import { ChargeContextProvider } from "@/providers/ChargeContext";
import { UtilizeContextProvider } from "@/providers/UtilizeContext";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
});

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
    <main className={`${manrope.variable} font-sans min-h-screen`}>
      <Provider store={store}>
        <NextIntlClientProvider
          locale={router.locale}
          messages={pageProps.messages}
          timeZone="Europe/Berlin"
        >
          <SnackbarProvider anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
            <AuthProvider>
              {/* --- NEU: Die Logik-Provider hier einfügen --- */}
              <ChargeContextProvider>
                <UtilizeContextProvider>
                  <AppLayout>
                      <Component {...pageProps} />
                  </AppLayout>
                </UtilizeContextProvider>
              </ChargeContextProvider>
              {/* ------------------------------------------- */}
            </AuthProvider>
          </SnackbarProvider>
        </NextIntlClientProvider>
      </Provider>
    </main>
  );
}
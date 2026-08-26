import Footer from "@/components/layouts/Footer/Footer";
import Header from "@/components/layouts/Header/Header";
import ReduxProvider from "@/components/shared/providers/ReduxProvider";
import { ThemeProvider } from "@/components/shared/providers/ThemeProvider";
import StoreInitializer from "@/components/shared/StoreInitializer";
import { Toaster } from "@/components/ui/sonner";
import { Directions, Languages } from "@/constants/enums";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { getCurrencyCode, getPublicSettings } from "@/server/server-utils";
import "@/styles/globals.css";
import { SessionProvider } from "next-auth/react";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Cairo, Nunito, Poppins, Tajawal } from "next/font/google";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const settings = await getPublicSettings(locale);
  const favicon = settings?.faviconUrl || "/favicon.ico";
  return {
    title: {
      template: `%s | ${settings?.siteName}`,
      default: settings?.siteName,
    },
    description: settings?.siteDescription,
    icons: {
      icon: favicon,
      apple: favicon,
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// arabic fonts
const cairo = Cairo({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-cairo",
});

const tajawal = Tajawal({
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
  variable: "--font-tajawal",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const nunito = Nunito({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-nunito",
});

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const settings = await getPublicSettings(locale);
  const currencyCode = await getCurrencyCode();

  return (
    <html
      lang={locale}
      dir={locale === Languages.ARABIC ? Directions.RTL : Directions.LTR}
      suppressHydrationWarning
    >
      <body
        className={cn(
          locale === Languages.ARABIC
            ? `${cairo.variable} ${tajawal.variable}`
            : `${poppins.variable} ${nunito.variable}`,
          locale === Languages.ARABIC && "ar",
          "flex flex-col min-h-screen mb-18 md:mb-0 mt-25.5 md:mt-0",
        )}
      >
        <ReduxProvider>
          <ThemeProvider
            attribute="data-theme"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
            themes={["green", "purple", "ocean", "orange"]}
          >
            <NextIntlClientProvider>
              <SessionProvider>
                <StoreInitializer currency={currencyCode} />
                <Header
                  logoUrl={settings?.logoUrl || ""}
                  contactPhone={settings?.contactPhone}
                />
                <main className="flex-1">{children}</main>
                <Toaster closeButton position="top-center" />
                <Footer
                  logoUrl={settings?.logoUrl || ""}
                  phone={settings?.contactPhone || "+201118125994"}
                  email={settings?.contactEmail}
                />
              </SessionProvider>
            </NextIntlClientProvider>
          </ThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}

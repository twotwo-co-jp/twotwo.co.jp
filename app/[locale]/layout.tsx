import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Sans_SC, Noto_Sans } from "next/font/google";
import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { SITE_NAME, SITE_URL, buildMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/i18n";
import SideNav from "@/components/layouts/side-nav";
import { Navigation } from "@/components/layouts/nav";
import { Separator } from "@/components/ui/separator";
import { ChangeLanguage } from "@/components/layouts/lang";
import Image from "next/image";
import logo from "@/public/logo.png";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@next/third-parties/google";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: true,
});

const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sans-sc",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
});

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      template: `%s | ${SITE_NAME[locale]}`,
      default: SITE_NAME[locale],
    },
    ...buildMetadata({ locale, path: "/", description: t("siteDescription") }),
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "meta" });
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME[locale as Locale],
    alternateName: ["株式会社TWOTWO", "TWOTWO Co., Ltd."],
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: t("siteDescription"),
    foundingDate: "2020-01-31",
    email: "contact@twotwo.co.jp",
    telephone: "+81-3-6820-6080",
    address: {
      "@type": "PostalAddress",
      postalCode: "116-0013",
      addressRegion: "東京都",
      addressLocality: "荒川区",
      streetAddress: "西日暮里2丁目26番地6号",
      addressCountry: "JP",
    },
  };

  const fontClass =
    locale === "ja"
      ? notoSansJP.variable
      : locale === "zh"
      ? notoSansSC.variable
      : notoSans.variable;
  return (
    <html lang={locale}>
      <body
        className={`${fontClass} antialiased flex flex-col min-h-[100dvh] bg-background text-foreground scrollbar-gutter-stable overflow-y-scroll`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <header className="flex items-center h-16 px-2">
            <SideNav />
            <Link href="/" className="flex items-center gap-2">
              <Image src={logo} alt={SITE_NAME[locale as Locale]} width={32} />
              <div className="font-bold md:text-lg">{SITE_NAME[locale as Locale]}</div>
            </Link>
            <div className="flex-1 flex justify-end gap-4">
              <Navigation />
              <ChangeLanguage locale={locale} />
            </div>
          </header>
          <Separator />
          <main className="flex flex-1 justify-center p-8">{children}</main>
          <Separator />
          <footer className="flex items-center justify-center h-16">
            &copy; {new Date().getFullYear()} TWOTWO Co.,Ltd.
          </footer>
        </NextIntlClientProvider>
        <SpeedInsights />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}

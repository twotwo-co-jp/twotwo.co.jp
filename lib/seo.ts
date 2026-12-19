import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/lib/i18n";

export const SITE_URL = "https://twotwo.co.jp";

export const SITE_NAME: Record<Locale, string> = {
  ja: "株式会社TWOTWO",
  zh: "株式会社TWOTWO",
  en: "TWOTWO Co., Ltd.",
};

const OG_LOCALE: Record<Locale, string> = {
  ja: "ja_JP",
  zh: "zh_CN",
  en: "en_US",
};

/** locale + path から公開URLのパスを返す（ja は接頭辞なし） */
export function localizedPath(locale: Locale, path: string) {
  const p = path === "/" ? "" : path;
  return locale === routing.defaultLocale ? p || "/" : `/${locale}${p}`;
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title?: string;
  description: string;
}): Metadata {
  const languages: Record<string, string> = Object.fromEntries(
    routing.locales.map((l) => [l, localizedPath(l, path)])
  );
  languages["x-default"] = localizedPath(routing.defaultLocale, path);
  const url = localizedPath(locale, path);

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME[locale],
      title: title ? `${title} | ${SITE_NAME[locale]}` : SITE_NAME[locale],
      description,
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALE[l]),
      images: [{ url: "/twotwo-logo.webp", width: 200, height: 200 }],
    },
    twitter: { card: "summary" },
  };
}

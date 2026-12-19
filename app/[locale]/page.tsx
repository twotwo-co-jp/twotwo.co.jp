import { Metadata } from "next";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({ locale, path: "/", description: t("siteDescription") });
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomeContent />;
}

function HomeContent() {
  const t = useTranslations("home");

  return (
    <div className="flex flex-col items-center">
      <Image
        src="/twotwo-logo.webp"
        alt="TWOTWO logo"
        width={200}
        height={200}
        priority
        sizes="(max-width: 480px) 100px, (max-width: 768px) 150px, 200px"
        className="max-w-full h-auto"
      />
      <h1 className="flex flex-col items-center text-2xl md:text-4xl font-bold mt-4 gap-4">
        <span>{t("slogan1")}</span>
        <span>{t("slogan2")}</span>
      </h1>
    </div>
  );
}

import { Metadata } from "next"
import { useTranslations } from "next-intl"
import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { Mail, PhoneCall } from "lucide-react"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta.contact" });
  return buildMetadata({
    locale,
    path: "/contact",
    title: t("title"),
    description: t("description"),
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Contact />;
}

function Contact() {
  const t = useTranslations('contact')
  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-4">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-semibold">{t('title')}</h1>
        <div className="flex items-center justify-start space-x-4">
          <Mail className="w-8 h-8 text-primary" />
          <a 
            href="mailto:contact@twotwo.co.jp" 
            className="text-2xl font-medium text-primary hover:underline"
          >
            contact@twotwo.co.jp
          </a>
        </div>
        <div className="flex items-center justify-start space-x-4">
          <PhoneCall className="w-8 h-8 text-primary" />
          <a 
            href="tel:03-6820-6080" 
            className="text-2xl font-medium text-primary hover:underline"
          >
            03-6820-6080
          </a>
        </div>
      </div>
    </div>
  )
}

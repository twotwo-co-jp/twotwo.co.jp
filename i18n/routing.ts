import { defineRouting } from "next-intl/routing";
import { VALID_LOCALES } from "@/lib/i18n";

export const routing = defineRouting({
  locales: VALID_LOCALES,
  defaultLocale: "ja",
  // ja は従来どおり / 、zh / en は /zh /en
  localePrefix: "as-needed",
});

export type LanguageCode = "EN" | "FR" | "ES" | "PT" | "AR" | "YO";

export type LocaleDictionary = Record<string, string>;

export const languageStorageKey = "agronexis_language";

export const languages: Array<{ label: string; code: LanguageCode; htmlLang: string; dir: "ltr" | "rtl" }> = [
  { label: "English", code: "EN", htmlLang: "en", dir: "ltr" },
  { label: "French", code: "FR", htmlLang: "fr", dir: "ltr" },
  { label: "Spanish", code: "ES", htmlLang: "es", dir: "ltr" },
  { label: "Portuguese", code: "PT", htmlLang: "pt", dir: "ltr" },
  { label: "Arabic", code: "AR", htmlLang: "ar", dir: "rtl" },
  { label: "Yoruba", code: "YO", htmlLang: "yo", dir: "ltr" },
];

export const localeNamespaces = [
  "common",
  "dashboard",
  "login",
  "settings",
  "profile",
  "alerts",
  "farms",
  "billing",
  "help",
  "landing",
  "bookDemo",
] as const;

const importers: Record<LanguageCode, Record<(typeof localeNamespaces)[number], () => Promise<{ default: LocaleDictionary }>>> = {
  EN: {
    common: () => import("@/src/locales/en/common.json"),
    dashboard: () => import("@/src/locales/en/dashboard.json"),
    login: () => import("@/src/locales/en/login.json"),
    settings: () => import("@/src/locales/en/settings.json"),
    profile: () => import("@/src/locales/en/profile.json"),
    alerts: () => import("@/src/locales/en/alerts.json"),
    farms: () => import("@/src/locales/en/farms.json"),
    billing: () => import("@/src/locales/en/billing.json"),
    help: () => import("@/src/locales/en/help.json"),
    landing: () => import("@/src/locales/en/landing.json"),
    bookDemo: () => import("@/src/locales/en/bookDemo.json"),
  },
  FR: {
    common: () => import("@/src/locales/fr/common.json"),
    dashboard: () => import("@/src/locales/fr/dashboard.json"),
    login: () => import("@/src/locales/fr/login.json"),
    settings: () => import("@/src/locales/fr/settings.json"),
    profile: () => import("@/src/locales/fr/profile.json"),
    alerts: () => import("@/src/locales/fr/alerts.json"),
    farms: () => import("@/src/locales/fr/farms.json"),
    billing: () => import("@/src/locales/fr/billing.json"),
    help: () => import("@/src/locales/fr/help.json"),
    landing: () => import("@/src/locales/fr/landing.json"),
    bookDemo: () => import("@/src/locales/fr/bookDemo.json"),
  },
  ES: {
    common: () => import("@/src/locales/es/common.json"),
    dashboard: () => import("@/src/locales/es/dashboard.json"),
    login: () => import("@/src/locales/es/login.json"),
    settings: () => import("@/src/locales/es/settings.json"),
    profile: () => import("@/src/locales/es/profile.json"),
    alerts: () => import("@/src/locales/es/alerts.json"),
    farms: () => import("@/src/locales/es/farms.json"),
    billing: () => import("@/src/locales/es/billing.json"),
    help: () => import("@/src/locales/es/help.json"),
    landing: () => import("@/src/locales/es/landing.json"),
    bookDemo: () => import("@/src/locales/es/bookDemo.json"),
  },
  PT: {
    common: () => import("@/src/locales/pt/common.json"),
    dashboard: () => import("@/src/locales/pt/dashboard.json"),
    login: () => import("@/src/locales/pt/login.json"),
    settings: () => import("@/src/locales/pt/settings.json"),
    profile: () => import("@/src/locales/pt/profile.json"),
    alerts: () => import("@/src/locales/pt/alerts.json"),
    farms: () => import("@/src/locales/pt/farms.json"),
    billing: () => import("@/src/locales/pt/billing.json"),
    help: () => import("@/src/locales/pt/help.json"),
    landing: () => import("@/src/locales/pt/landing.json"),
    bookDemo: () => import("@/src/locales/pt/bookDemo.json"),
  },
  AR: {
    common: () => import("@/src/locales/ar/common.json"),
    dashboard: () => import("@/src/locales/ar/dashboard.json"),
    login: () => import("@/src/locales/ar/login.json"),
    settings: () => import("@/src/locales/ar/settings.json"),
    profile: () => import("@/src/locales/ar/profile.json"),
    alerts: () => import("@/src/locales/ar/alerts.json"),
    farms: () => import("@/src/locales/ar/farms.json"),
    billing: () => import("@/src/locales/ar/billing.json"),
    help: () => import("@/src/locales/ar/help.json"),
    landing: () => import("@/src/locales/ar/landing.json"),
    bookDemo: () => import("@/src/locales/ar/bookDemo.json"),
  },
  YO: {
    common: () => import("@/src/locales/yo/common.json"),
    dashboard: () => import("@/src/locales/yo/dashboard.json"),
    login: () => import("@/src/locales/yo/login.json"),
    settings: () => import("@/src/locales/yo/settings.json"),
    profile: () => import("@/src/locales/yo/profile.json"),
    alerts: () => import("@/src/locales/yo/alerts.json"),
    farms: () => import("@/src/locales/yo/farms.json"),
    billing: () => import("@/src/locales/yo/billing.json"),
    help: () => import("@/src/locales/yo/help.json"),
    landing: () => import("@/src/locales/yo/landing.json"),
    bookDemo: () => import("@/src/locales/yo/bookDemo.json"),
  },
};

export function getLanguage(code: string | null | undefined) {
  return languages.find((language) => language.code === code) ?? languages[0];
}

export async function loadLocale(code: LanguageCode) {
  const dictionaries = await Promise.all(
    localeNamespaces.map(async (namespace) => {
      const localeModule = await importers[code][namespace]();
      return localeModule.default;
    }),
  );

  return dictionaries.reduce<LocaleDictionary>((merged, dictionary) => ({ ...merged, ...dictionary }), {});
}

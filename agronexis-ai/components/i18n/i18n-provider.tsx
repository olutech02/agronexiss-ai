"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { getLanguage, languageStorageKey, languages, loadLocale, type LanguageCode, type LocaleDictionary } from "@/lib/i18n";

type I18nContextValue = {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  t: (value: string) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

const ignoredTags = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "CANVAS"]);
const translatedAttributes = ["placeholder", "aria-label", "title", "alt"];
const phraseFallbacks: Record<LanguageCode, Record<string, string>> = {
  EN: {},
  FR: {
    "precision agriculture": "agriculture de précision",
    "farm operations": "opérations agricoles",
    "command center": "centre de commande",
    "workspace": "espace de travail",
    "dashboard": "tableau de bord",
    "settings": "paramètres",
    "profile": "profil",
    "account": "compte",
    "billing": "facturation",
    "subscription": "abonnement",
    "plan": "forfait",
    "support": "assistance",
    "help center": "centre d'aide",
    "knowledge base": "base de connaissances",
    "documentation": "documentation",
    "system status": "état du système",
    "recent articles": "articles récents",
    "popular guides": "guides populaires",
    "video tutorials": "tutoriels vidéo",
    "live chat": "chat en direct",
    "contact support": "contacter l'assistance",
    "submit ticket": "envoyer un ticket",
    "search": "rechercher",
    "notifications": "notifications",
    "language": "langue",
    "weather": "météo",
    "livestock": "bétail",
    "farms": "exploitations",
    "alerts": "alertes",
    "analytics": "analyses",
    "reports": "rapports",
    "users": "utilisateurs",
    "storage": "stockage",
    "api usage": "utilisation de l'API",
    "payment method": "moyen de paiement",
    "invoices": "factures",
    "billing history": "historique de facturation",
    "usage summary": "résumé de l'utilisation",
    "available plans": "forfaits disponibles",
    "current plan": "forfait actuel",
    "monthly cost": "coût mensuel",
    "renewal date": "date de renouvellement",
    "upgrade": "mettre à niveau",
    "downgrade": "rétrograder",
    "cancel": "annuler",
    "delete": "supprimer",
    "save": "enregistrer",
    "download": "télécharger",
    "update": "mettre à jour",
    "manage": "gérer",
    "active": "actif",
    "online": "en ligne",
    "operational": "opérationnel",
    "healthy": "sain",
    "critical": "critique",
    "warning": "avertissement",
    "review": "révision",
    "name": "nom",
    "email": "e-mail",
    "subject": "sujet",
    "category": "catégorie",
    "message": "message",
    "password": "mot de passe",
    "login": "connexion",
    "register": "inscription",
    "forgot password": "mot de passe oublié",
    "reset password": "réinitialiser le mot de passe",
    "validation": "validation",
    "success": "succès",
    "error": "erreur",
    "loading": "chargement",
    "no results found": "aucun résultat trouvé",
    "secure": "sécurisé",
    "enterprise": "entreprise",
    "organization": "organisation",
    "activity": "activité",
    "status": "statut",
    "history": "historique",
    "details": "détails",
    "overview": "aperçu",
    "data": "données"
  },
  ES: {
    "precision agriculture": "agricultura de precisión",
    "farm operations": "operaciones agrícolas",
    "command center": "centro de mando",
    "workspace": "espacio de trabajo",
    "dashboard": "panel",
    "settings": "configuración",
    "profile": "perfil",
    "account": "cuenta",
    "billing": "facturación",
    "subscription": "suscripción",
    "plan": "plan",
    "support": "soporte",
    "help center": "centro de ayuda",
    "knowledge base": "base de conocimiento",
    "documentation": "documentación",
    "system status": "estado del sistema",
    "recent articles": "artículos recientes",
    "popular guides": "guías populares",
    "video tutorials": "tutoriales en video",
    "live chat": "chat en vivo",
    "contact support": "contactar soporte",
    "submit ticket": "enviar ticket",
    "search": "buscar",
    "notifications": "notificaciones",
    "language": "idioma",
    "weather": "clima",
    "livestock": "ganado",
    "farms": "granjas",
    "alerts": "alertas",
    "analytics": "analítica",
    "reports": "informes",
    "users": "usuarios",
    "storage": "almacenamiento",
    "api usage": "uso de API",
    "payment method": "método de pago",
    "invoices": "facturas",
    "billing history": "historial de facturación",
    "usage summary": "resumen de uso",
    "available plans": "planes disponibles",
    "current plan": "plan actual",
    "monthly cost": "costo mensual",
    "renewal date": "fecha de renovación",
    "upgrade": "mejorar",
    "downgrade": "reducir",
    "cancel": "cancelar",
    "delete": "eliminar",
    "save": "guardar",
    "download": "descargar",
    "update": "actualizar",
    "manage": "gestionar",
    "active": "activo",
    "online": "en línea",
    "operational": "operativo",
    "healthy": "saludable",
    "critical": "crítico",
    "warning": "advertencia",
    "review": "revisión",
    "name": "nombre",
    "email": "correo electrónico",
    "subject": "asunto",
    "category": "categoría",
    "message": "mensaje",
    "password": "contraseña",
    "login": "inicio de sesión",
    "register": "registrarse",
    "forgot password": "olvidé mi contraseña",
    "reset password": "restablecer contraseña",
    "validation": "validación",
    "success": "éxito",
    "error": "error",
    "loading": "cargando",
    "no results found": "no se encontraron resultados",
    "secure": "seguro",
    "enterprise": "empresa",
    "organization": "organización",
    "activity": "actividad",
    "status": "estado",
    "history": "historial",
    "details": "detalles",
    "overview": "resumen",
    "data": "datos"
  },
  PT: {
    "precision agriculture": "agricultura de precisão",
    "farm operations": "operações agrícolas",
    "command center": "centro de comando",
    "workspace": "workspace",
    "dashboard": "painel",
    "settings": "configurações",
    "profile": "perfil",
    "account": "conta",
    "billing": "cobrança",
    "subscription": "assinatura",
    "plan": "plano",
    "support": "suporte",
    "help center": "central de ajuda",
    "knowledge base": "base de conhecimento",
    "documentation": "documentação",
    "system status": "status do sistema",
    "recent articles": "artigos recentes",
    "popular guides": "guias populares",
    "video tutorials": "tutoriais em vídeo",
    "live chat": "chat ao vivo",
    "contact support": "contatar suporte",
    "submit ticket": "enviar chamado",
    "search": "pesquisar",
    "notifications": "notificações",
    "language": "idioma",
    "weather": "clima",
    "livestock": "pecuária",
    "farms": "fazendas",
    "alerts": "alertas",
    "analytics": "análises",
    "reports": "relatórios",
    "users": "usuários",
    "storage": "armazenamento",
    "api usage": "uso da API",
    "payment method": "forma de pagamento",
    "invoices": "faturas",
    "billing history": "histórico de cobrança",
    "usage summary": "resumo de uso",
    "available plans": "planos disponíveis",
    "current plan": "plano atual",
    "monthly cost": "custo mensal",
    "renewal date": "data de renovação",
    "upgrade": "upgrade",
    "downgrade": "downgrade",
    "cancel": "cancelar",
    "delete": "excluir",
    "save": "salvar",
    "download": "baixar",
    "update": "atualizar",
    "manage": "gerenciar",
    "active": "ativo",
    "online": "online",
    "operational": "operacional",
    "healthy": "saudável",
    "critical": "crítico",
    "warning": "aviso",
    "review": "revisão",
    "name": "nome",
    "email": "e-mail",
    "subject": "assunto",
    "category": "categoria",
    "message": "mensagem",
    "password": "senha",
    "login": "login",
    "register": "registrar",
    "forgot password": "esqueci a senha",
    "reset password": "redefinir senha",
    "validation": "validação",
    "success": "sucesso",
    "error": "erro",
    "loading": "carregando",
    "no results found": "nenhum resultado encontrado",
    "secure": "seguro",
    "enterprise": "empresa",
    "organization": "organização",
    "activity": "atividade",
    "status": "status",
    "history": "histórico",
    "details": "detalhes",
    "overview": "visão geral",
    "data": "dados"
  },
  AR: {
    "precision agriculture": "الزراعة الدقيقة",
    "farm operations": "عمليات المزارع",
    "command center": "مركز القيادة",
    "workspace": "مساحة العمل",
    "dashboard": "لوحة التحكم",
    "settings": "الإعدادات",
    "profile": "الملف الشخصي",
    "account": "الحساب",
    "billing": "الفوترة",
    "subscription": "الاشتراك",
    "plan": "الخطة",
    "support": "الدعم",
    "help center": "مركز المساعدة",
    "knowledge base": "قاعدة المعرفة",
    "documentation": "الوثائق",
    "system status": "حالة النظام",
    "recent articles": "المقالات الحديثة",
    "popular guides": "الأدلة الشائعة",
    "video tutorials": "دروس الفيديو",
    "live chat": "الدردشة المباشرة",
    "contact support": "التواصل مع الدعم",
    "submit ticket": "إرسال تذكرة",
    "search": "بحث",
    "notifications": "الإشعارات",
    "language": "اللغة",
    "weather": "الطقس",
    "livestock": "الثروة الحيوانية",
    "farms": "المزارع",
    "alerts": "التنبيهات",
    "analytics": "التحليلات",
    "reports": "التقارير",
    "users": "المستخدمون",
    "storage": "التخزين",
    "api usage": "استخدام واجهة API",
    "payment method": "طريقة الدفع",
    "invoices": "الفواتير",
    "billing history": "سجل الفوترة",
    "usage summary": "ملخص الاستخدام",
    "available plans": "الخطط المتاحة",
    "current plan": "الخطة الحالية",
    "monthly cost": "التكلفة الشهرية",
    "renewal date": "تاريخ التجديد",
    "upgrade": "ترقية",
    "downgrade": "تخفيض",
    "cancel": "إلغاء",
    "delete": "حذف",
    "save": "حفظ",
    "download": "تنزيل",
    "update": "تحديث",
    "manage": "إدارة",
    "active": "نشط",
    "online": "متصل",
    "operational": "يعمل",
    "healthy": "سليم",
    "critical": "حرج",
    "warning": "تحذير",
    "review": "مراجعة",
    "name": "الاسم",
    "email": "البريد الإلكتروني",
    "subject": "الموضوع",
    "category": "الفئة",
    "message": "الرسالة",
    "password": "كلمة المرور",
    "login": "تسجيل الدخول",
    "register": "تسجيل",
    "forgot password": "نسيت كلمة المرور",
    "reset password": "إعادة تعيين كلمة المرور",
    "validation": "التحقق",
    "success": "نجاح",
    "error": "خطأ",
    "loading": "جارٍ التحميل",
    "no results found": "لم يتم العثور على نتائج",
    "secure": "آمن",
    "enterprise": "مؤسسي",
    "organization": "المؤسسة",
    "activity": "النشاط",
    "status": "الحالة",
    "history": "السجل",
    "details": "التفاصيل",
    "overview": "نظرة عامة",
    "data": "البيانات"
  },
  YO: {
    "precision agriculture": "ogbin tó péye",
    "farm operations": "ìṣiṣẹ́ ọgbà",
    "command center": "ile-iṣẹ́ àṣẹ",
    "workspace": "ibi iṣẹ́",
    "dashboard": "dasibodu",
    "settings": "àwọn ètò",
    "profile": "àlàyé olùmúlò",
    "account": "àkọọlẹ",
    "billing": "ìdíyelé",
    "subscription": "ìforúkọsílẹ̀",
    "plan": "ètò",
    "support": "ìrànwọ́",
    "help center": "ibi ìrànwọ́",
    "knowledge base": "ìpìlẹ̀ ìmọ̀",
    "documentation": "àkọsílẹ̀",
    "system status": "ipò ẹ̀rọ",
    "recent articles": "àwọn àpilẹ̀kọ tuntun",
    "popular guides": "àwọn ìtọ́sọ́nà gbajúmọ̀",
    "video tutorials": "àwọn ìkọ́ni fídíò",
    "live chat": "ìfọ̀rọ̀wérọ̀ lójú ẹsẹ̀",
    "contact support": "kan ìrànwọ́ sí",
    "submit ticket": "fi tikẹ́ẹ̀tì ránṣẹ́",
    "search": "wá",
    "notifications": "àwọn ìfitónilétí",
    "language": "èdè",
    "weather": "ojú-ọjọ́",
    "livestock": "ẹran ọ̀sìn",
    "farms": "àwọn ọgbà",
    "alerts": "àwọn ìkìlọ̀",
    "analytics": "ìtúpalẹ̀",
    "reports": "àwọn ìròyìn",
    "users": "àwọn olùmúlò",
    "storage": "ibi ìpamọ́",
    "api usage": "lílò API",
    "payment method": "ọ̀nà ìsanwó",
    "invoices": "àwọn ìwé owó",
    "billing history": "ìtàn ìdíyelé",
    "usage summary": "àkótán lílò",
    "available plans": "àwọn ètò tó wà",
    "current plan": "ètò lọ́wọ́lọ́wọ́",
    "monthly cost": "owó oṣù",
    "renewal date": "ọjọ́ ìtúnṣe",
    "upgrade": "gbéga",
    "downgrade": "dín kù",
    "cancel": "fagilé",
    "delete": "paarẹ",
    "save": "fipamọ́",
    "download": "gba sílẹ̀",
    "update": "ṣàfikún",
    "manage": "ṣàkóso",
    "active": "ń ṣiṣẹ́",
    "online": "lórí ayélujára",
    "operational": "ń ṣiṣẹ́",
    "healthy": "ní ìlera",
    "critical": "pàtàkì gan",
    "warning": "ìkìlọ̀",
    "review": "àyẹ̀wò",
    "name": "orúkọ",
    "email": "ímeèlì",
    "subject": "kókó",
    "category": "ẹ̀ka",
    "message": "ìfiranṣẹ́",
    "password": "ọ̀rọ̀ aṣínà",
    "login": "wọlé",
    "register": "forúkọsílẹ̀",
    "forgot password": "gbàgbé ọ̀rọ̀ aṣínà",
    "reset password": "tún ọ̀rọ̀ aṣínà ṣe",
    "validation": "ìfọwọ́sí",
    "success": "àṣeyọrí",
    "error": "àṣìṣe",
    "loading": "ìkójọpọ̀",
    "no results found": "a kò rí èsì kankan",
    "secure": "ní ààbò",
    "enterprise": "ilé-iṣẹ́",
    "organization": "àjọ",
    "activity": "ìṣe",
    "status": "ipò",
    "history": "ìtàn",
    "details": "àlàyé",
    "overview": "àkótán",
    "data": "dátà"
  }
};

function normalize(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function applyPhraseFallback(value: string, language: LanguageCode) {
  if (language === "EN") return value;

  const fallback = phraseFallbacks[language];
  let translated = value;

  Object.entries(fallback)
    .sort(([left], [right]) => right.length - left.length)
    .forEach(([source, target]) => {
      translated = translated.replace(new RegExp(escapeRegExp(source), "gi"), target);
    });

  return translated;
}

function translateValue(value: string, dictionary: LocaleDictionary, fallback: LocaleDictionary, language: LanguageCode) {
  const key = normalize(value);
  return dictionary[key] ?? fallback[key] ?? applyPhraseFallback(value, language);
}

function preserveOuterWhitespace(original: string, translated: string) {
  const prefix = original.match(/^\s*/)?.[0] ?? "";
  const suffix = original.match(/\s*$/)?.[0] ?? "";
  return `${prefix}${translated}${suffix}`;
}

function shouldSkipNode(node: Node) {
  const parent = node.parentElement;
  if (!parent) return true;
  if (ignoredTags.has(parent.tagName)) return true;
  if (parent.closest("[data-no-translate]")) return true;
  return false;
}

function applyTranslations(root: ParentNode, dictionary: LocaleDictionary, fallback: LocaleDictionary, language: LanguageCode, textOriginals: WeakMap<Node, string>) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes: Node[] = [];

  while (walker.nextNode()) {
    textNodes.push(walker.currentNode);
  }

  textNodes.forEach((node) => {
    if (shouldSkipNode(node)) return;
    const current = node.textContent ?? "";
    if (!normalize(current)) return;

    const original = textOriginals.get(node) ?? current;
    textOriginals.set(node, original);
    const translated = translateValue(original, dictionary, fallback, language);
    const nextText = preserveOuterWhitespace(original, translated);
    if (node.textContent !== nextText) {
      node.textContent = nextText;
    }
  });

  root.querySelectorAll<HTMLElement>("input, textarea, select, button, img, [aria-label], [title]").forEach((element) => {
    if (element.closest("[data-no-translate]")) return;

    translatedAttributes.forEach((attribute) => {
      const current = element.getAttribute(attribute);
      if (!current || !normalize(current)) return;

      const originalKey = `i18nOriginal${attribute.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())}`;
      const existingOriginal = element.dataset[originalKey];
      const original = existingOriginal ?? current;
      element.dataset[originalKey] = original;
      const translated = translateValue(original, dictionary, fallback, language);
      if (element.getAttribute(attribute) !== translated) {
        element.setAttribute(attribute, translated);
      }
    });
  });
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    if (typeof window === "undefined") return "EN";
    return getLanguage(window.localStorage.getItem(languageStorageKey)).code;
  });
  const [dictionary, setDictionary] = useState<LocaleDictionary>({});
  const [fallbackDictionary, setFallbackDictionary] = useState<LocaleDictionary>({});
  const textOriginals = useRef(new WeakMap<Node, string>());

  useEffect(() => {
    let active = true;

    async function loadDictionaries() {
      const [english, selected] = await Promise.all([
        loadLocale("EN"),
        language === "EN" ? loadLocale("EN") : loadLocale(language),
      ]);

      if (!active) return;
      setFallbackDictionary(english);
      setDictionary(selected);
    }

    loadDictionaries();
    return () => {
      active = false;
    };
  }, [language]);

  useEffect(() => {
    const selected = getLanguage(language);
    document.documentElement.lang = selected.htmlLang;
    document.documentElement.dir = selected.dir;
    document.body.classList.toggle("agronexis-rtl", selected.dir === "rtl");
    window.localStorage.setItem(languageStorageKey, selected.code);
    window.dispatchEvent(new CustomEvent("agronexis-language-applied", { detail: selected }));
  }, [language]);

  useEffect(() => {
    const handleLanguageChange = (event: Event) => {
      const nextLanguage = getLanguage((event as CustomEvent<LanguageCode>).detail).code;
      setLanguageState(nextLanguage);
    };

    window.addEventListener("agronexis-language-change", handleLanguageChange);
    return () => window.removeEventListener("agronexis-language-change", handleLanguageChange);
  }, []);

  useEffect(() => {
    if (Object.keys(fallbackDictionary).length === 0) return;

    const translate = () => applyTranslations(document.body, dictionary, fallbackDictionary, language, textOriginals.current);
    const frame = window.requestAnimationFrame(translate);
    const observer = new MutationObserver(() => {
      window.requestAnimationFrame(translate);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: translatedAttributes,
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [dictionary, fallbackDictionary, language]);

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      setLanguage: (nextLanguage) => {
        window.dispatchEvent(new CustomEvent("agronexis-language-change", { detail: nextLanguage }));
      },
      t: (key) => translateValue(key, dictionary, fallbackDictionary, language),
    }),
    [dictionary, fallbackDictionary, language],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used inside I18nProvider");
  }
  return context;
}

export { languages };

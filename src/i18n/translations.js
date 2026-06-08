const TRANSLATIONS = {
  en: {
    code: "en",
    label: "English",
    dir: "ltr",
    nav: { overview: "Overview", projects: "Projects", files: "Files", map: "GIS Map", ai: "AI Assist", analytics: "Analytics", settings: "Settings" },
    settings: { title: "Settings", profile: "Profile", language: "Language", aiPrefs: "AI Preferences", appearance: "Appearance", theme: "Theme", dark: "Dark", light: "Light" },
    map: { title: "GIS Map", street: "Street", satellite: "Satellite", topo: "Topo", coord: "Coords", layers: "Layers" },
    ai: { title: "AI Copilot", clear: "Clear Map", placeholder: "Ask about your map, add points, generate reports...", features: "map feature", session: "Session active" },
    stats: { points: "Survey Points", total: "Total", vs: "vs Last Year" },
    file: { upload: "Upload", processing: "Processing..." },
    common: { loading: "Loading...", back: "Back to Site", start: "Start" },
  },
  fr: {
    code: "fr",
    label: "Français",
    dir: "ltr",
    nav: { overview: "Aperçu", projects: "Projets", files: "Fichiers", map: "Carte SIG", ai: "IA Assistante", analytics: "Analytiques", settings: "Paramètres" },
    settings: { title: "Paramètres", profile: "Profil", language: "Langue", aiPrefs: "Préférences IA", appearance: "Apparence", theme: "Thème", dark: "Sombre", light: "Clair" },
    map: { title: "Carte SIG", street: "Rue", satellite: "Satellite", topo: "Topo", coord: "Coords", layers: "Couches" },
    ai: { title: "Copilote IA", clear: "Effacer la carte", placeholder: "Interrogez votre carte, ajoutez des points, générez des rapports...", features: "élément carto", session: "Session active" },
    stats: { points: "Points Topo", total: "Total", vs: "vs Année Passée" },
    file: { upload: "Importer", processing: "Traitement..." },
    common: { loading: "Chargement...", back: "Retour au Site", start: "Commencer" },
  },
  ar: {
    code: "ar",
    label: "العربية",
    dir: "rtl",
    nav: { overview: "نظرة عامة", projects: "المشاريع", files: "الملفات", map: "خريطة GIS", ai: "المساعد الذكي", analytics: "التحليلات", settings: "الإعدادات" },
    settings: { title: "الإعدادات", profile: "الملف الشخصي", language: "اللغة", aiPrefs: "تفضيلات الذكاء الاصطناعي", appearance: "المظهر", theme: "السمة", dark: "داكن", light: "فاتح" },
    map: { title: "خريطة GIS", street: "شارع", satellite: "قمر صناعي", topo: "طوبوغرافي", coord: "إحداثيات", layers: "طبقات" },
    ai: { title: "المساعد الذكي", clear: "مسح الخريطة", placeholder: "اسأل عن الخريطة، أضف نقاطًا، أنشئ تقارير...", features: "عنصر خريطة", session: "جلسة نشطة" },
    stats: { points: "نقاط المسح", total: "المجموع", vs: "مقارنة بالعام الماضي" },
    file: { upload: "رفع", processing: "معالجة..." },
    common: { loading: "جارٍ التحميل...", back: "العودة إلى الموقع", start: "ابدأ" },
  },
};

let currentLang = "en";

export function setLanguage(lang) {
  if (TRANSLATIONS[lang]) currentLang = lang;
}

export function getLanguage() {
  return currentLang;
}

export function t(path) {
  const keys = path.split(".");
  let val = TRANSLATIONS[currentLang];
  for (const key of keys) {
    if (val && val[key]) val = val[key];
    else return path;
  }
  return val;
}

export function getDirection() {
  return TRANSLATIONS[currentLang]?.dir || "ltr";
}

export function getLanguages() {
  return Object.entries(TRANSLATIONS).map(([code, t]) => ({ code, label: t.label }));
}

export default TRANSLATIONS;

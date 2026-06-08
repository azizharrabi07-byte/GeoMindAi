import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { setLanguage, getLanguage, getDirection, t as translate } from "./translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getLanguage);

  const changeLanguage = useCallback((code) => {
    setLanguage(code);
    setLangState(code);
    document.documentElement.dir = getDirection();
    document.documentElement.lang = code;
  }, []);

  useEffect(() => {
    document.documentElement.dir = getDirection();
    document.documentElement.lang = lang;
  }, [lang]);

  const value = { lang, changeLanguage, t: translate, dir: getDirection() };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

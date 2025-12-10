import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./en";
import fa from "./fa";
import tr from "./tr";
import ar from "./ar";

const resources = {
  en: {
    translation: en,
  },
  fa: {
    translation: fa,
  },
  tr: {
    translation: tr,
  },
  ar: { translation: ar },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

import { useTranslation } from "react-i18next";
import i18n from "../i18n";

export default function Header() {
  const { t } = useTranslation();

  const changeLang = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  const isRTL = ["fa", "ar"].includes(i18n.language);

  return (
    <header
      className={`w-full max-w-[1200px] bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
        isRTL ? "text-right" : "text-left"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <select
        onChange={changeLang}
        value={i18n.language}
        className="border border-gray-300 rounded-lg px-3 py-2 text-gray-700 focus:ring-2 focus:ring-blue-400 outline-none"
      >
        <option value="en">English</option>
        <option value="fa">فارسی</option>
        <option value="tr">Türkçe</option>
        <option value="ar">العربية</option>
      </select>

      <h1 className="text-2xl font-semibold text-gray-800">{t("title")}</h1>

      <nav className="flex items-center gap-4 text-gray-600 font-medium">
        <a href="#" className="hover:text-blue-600 transition-colors">
          {t("home")}
        </a>
        <a href="#" className="hover:text-blue-600 transition-colors">
          {t("about")}
        </a>
        <a href="#" className="hover:text-blue-600 transition-colors">
          {t("contact")}
        </a>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
          {t("register")}
        </button>
      </nav>
    </header>
  );
}

import { useTranslation } from "react-i18next";
import i18n from "../i18n";

export default function Section() {
  const { t } = useTranslation();
  const isRTL = ["fa", "ar"].includes(i18n.language);

  return (
    <section
      className={`w-full max-w-[1200px] my-10 bg-white/80 backdrop-blur-md rounded-2xl shadow-md p-8 ${
        isRTL ? "text-right" : "text-left"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-4">{t("welcome")}</h2>
      <p className="text-gray-600 leading-7">{t("description")}</p>
    </section>
  );
}

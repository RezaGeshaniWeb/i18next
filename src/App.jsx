import "./tailwind.css";
import Header from "./components/Header";
import Section from "./components/Section";

function App() {
  const isRTL = ["fa", "ar"].includes(
    window.localStorage?.getItem("i18nextLng") ?? "en"
  );

  return (
    <main
      className={`min-h-screen bg-gradient-to-r from-blue-100 to-purple-100 flex flex-col items-center p-6 ${
        isRTL ? "text-right" : "text-left"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <Header />
      <Section />
    </main>
  );
}

export default App;

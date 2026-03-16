import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Results from "./pages/Results";
import { translations } from "./translations";

function App() {
  const [lang, setLang] = useState("en");
  const t = translations[lang] || translations.en;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home lang={lang} setLang={setLang} t={t} />} />
        <Route path="/results" element={<Results lang={lang} setLang={setLang} t={t} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

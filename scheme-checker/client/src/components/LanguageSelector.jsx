import "./LanguageSelector.css";

const LANGUAGES = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिंदी" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "mr", label: "Marathi", native: "मराठी" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
];

const LanguageSelector = ({ currentLang, onSelect, t }) => {
  return (
    <div className="lang-selector">
      <span className="lang-label">{t.chooseLanguage}:</span>
      <div className="lang-buttons">
        {LANGUAGES.map((lang) => (
          <button
            key={lang.code}
            className={`lang-btn ${currentLang === lang.code ? "active" : ""}`}
            onClick={() => onSelect(lang.code)}
            title={lang.label}
          >
            <span className="lang-native">{lang.native}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSelector;

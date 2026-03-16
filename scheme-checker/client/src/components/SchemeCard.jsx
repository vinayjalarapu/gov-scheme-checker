import { CATEGORY_COLORS } from "../translations";
import "./SchemeCard.css";

const SchemeCard = ({ scheme, lang, t }) => {
  const getName = () => {
    if (lang !== "en" && scheme.nameTranslations?.[lang]) {
      return scheme.nameTranslations[lang];
    }
    return scheme.name;
  };

  const getDesc = () => {
    if (lang !== "en" && scheme.descriptionTranslations?.[lang]) {
      return scheme.descriptionTranslations[lang];
    }
    return scheme.description;
  };

  const catStyle = CATEGORY_COLORS[scheme.category] || CATEGORY_COLORS["Social Welfare"];

  const formatIncome = (val) => {
    if (val >= 9000000) return "No Limit";
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)} Lakh`;
    return `₹${val.toLocaleString("en-IN")}`;
  };

  return (
    <div className="scheme-card">
      <div className="scheme-card-header">
        <div className="scheme-meta-top">
          <span
            className="scheme-category-badge"
            style={{ backgroundColor: catStyle.bg, color: catStyle.color, borderColor: catStyle.border }}
          >
            {scheme.category}
          </span>
          {scheme.states?.includes("All") ? null : (
            <span className="scheme-state-badge">
              📍 {scheme.states?.join(", ")}
            </span>
          )}
        </div>
        <h3 className="scheme-name">{getName()}</h3>
        {scheme.ministry && (
          <p className="scheme-ministry">🏛️ {scheme.ministry}</p>
        )}
      </div>

      <div className="scheme-card-body">
        <p className="scheme-description">{getDesc()}</p>

        <div className="scheme-eligibility">
          <h4 className="section-label">📋 {t.eligibilityCriteria}</h4>
          <div className="eligibility-chips">
            <span className="e-chip age-chip">
              👤 {t.age}: {scheme.minAge}–{scheme.maxAge === 120 ? "Any" : scheme.maxAge} yrs
            </span>
            <span className="e-chip income-chip">
              💰 {t.income}: {formatIncome(scheme.incomeLimit)}
            </span>
            {scheme.gender && !scheme.gender.includes("All") && (
              <span className="e-chip gender-chip">
                🚻 {scheme.gender.join(", ")}
              </span>
            )}
            <span className="e-chip occ-chip">
              💼 {scheme.occupation?.includes("All") ? "All" : scheme.occupation?.join(", ")}
            </span>
          </div>
        </div>

        <div className="scheme-docs">
          <h4 className="section-label">📄 {t.documentsRequired}</h4>
          <ul className="doc-list">
            {scheme.documentsRequired?.map((doc, i) => (
              <li key={i} className="doc-item">
                <span className="doc-bullet">•</span> {doc}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="scheme-card-footer">
        <a
          href={scheme.applyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="apply-btn"
        >
          {t.applyNow} ↗
        </a>
      </div>
    </div>
  );
};

export default SchemeCard;

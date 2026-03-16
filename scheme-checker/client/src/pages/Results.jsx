import { useLocation, useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import SchemeCard from "../components/SchemeCard";
import LanguageSelector from "../components/LanguageSelector";
import { CATEGORY_COLORS } from "../translations";
import "./Results.css";

const Results = ({ lang, setLang, t }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { schemes = [], formData = {} } = location.state || {};

  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    if (!location.state) navigate("/");
    window.scrollTo(0, 0);
  }, []);

  const categories = ["All", ...new Set(schemes.map((s) => s.category))];

  const filtered = activeCategory === "All"
    ? schemes
    : schemes.filter((s) => s.category === activeCategory);

  const occupationLabel = {
    Farmer: t.farmer,
    Student: t.student,
    Worker: t.worker,
    Unemployed: t.unemployed,
    "Private Employee": t.privateEmployee,
  };

  return (
    <div className="results-page">
      {/* Top bar */}
      <div className="gov-topbar-results">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/60px-Emblem_of_India.svg.png"
          alt="India"
          className="topbar-emblem"
        />
        <div className="topbar-text">
          <span className="topbar-hi">भारत सरकार</span>
          <span className="topbar-en">Government of India</span>
        </div>
      </div>

      {/* Header */}
      <header className="results-header">
        <div className="results-header-inner">
          <div className="results-header-logo">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/60px-Emblem_of_India.svg.png"
              alt="India"
              className="results-emblem"
            />
            <div>
              <h1 className="results-gov-title">{t.appTitle}</h1>
              <p className="results-gov-subtitle">{t.appSubtitle}</p>
            </div>
          </div>
          <LanguageSelector currentLang={lang} onSelect={setLang} t={t} />
        </div>
      </header>

      <div className="results-stripe" />

      {/* Breadcrumb */}
      <div className="breadcrumb-bar-results">
        <div className="results-container">
          <Link to="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-sep">›</span>
          <Link to="/" className="breadcrumb-link">Scheme Eligibility</Link>
          <span className="breadcrumb-sep">›</span>
          <span>Results</span>
        </div>
      </div>

      <main className="results-main">
        <div className="results-container">

          {/* User Summary Card */}
          <div className="user-summary-card">
            <div className="user-summary-header">
              <span className="user-summary-icon">👤</span>
              <div>
                <h2 className="user-summary-name">{formData.name}</h2>
                <p className="user-summary-meta">
                  {formData.age} yrs • {formData.gender} •{" "}
                  {formData.state} •{" "}
                  {occupationLabel[formData.occupation] || formData.occupation}
                </p>
              </div>
              <div className="user-summary-count">
                <span className="count-number">{schemes.length}</span>
                <span className="count-label">{t.totalSchemes}</span>
              </div>
            </div>
          </div>

          {schemes.length === 0 ? (
            <div className="no-schemes">
              <div className="no-schemes-icon">😔</div>
              <h3>{t.noSchemes}</h3>
              <p>{t.noSchemesHint}</p>
              <button className="btn-back-lg" onClick={() => navigate("/")}>
                {t.backToForm}
              </button>
            </div>
          ) : (
            <>
              {/* Category Filter */}
              <div className="category-filter">
                <span className="filter-label">Filter by Category:</span>
                <div className="filter-tabs">
                  {categories.map((cat) => {
                    const count = cat === "All" ? schemes.length : schemes.filter(s => s.category === cat).length;
                    const style = cat !== "All" ? CATEGORY_COLORS[cat] : null;
                    return (
                      <button
                        key={cat}
                        className={`filter-tab ${activeCategory === cat ? "active" : ""}`}
                        onClick={() => setActiveCategory(cat)}
                        style={activeCategory === cat && style
                          ? { background: style.bg, color: style.color, borderColor: style.border }
                          : {}
                        }
                      >
                        {cat}
                        <span className="filter-count">{count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Results Heading */}
              <div className="results-heading">
                <h2>{t.eligibleSchemes}</h2>
                <span className="results-subcount">
                  Showing {filtered.length} of {schemes.length} schemes
                </span>
              </div>

              {/* Scheme Cards Grid */}
              <div className="schemes-grid">
                {filtered.map((scheme) => (
                  <SchemeCard
                    key={scheme._id}
                    scheme={scheme}
                    lang={lang}
                    t={t}
                  />
                ))}
              </div>

              {/* Back Button */}
              <div className="back-section">
                <button className="btn-back" onClick={() => navigate("/")}>
                  ← {t.backToForm}
                </button>
                <p className="disclaimer-text">
                  ⚠️ {t.footerNote}
                </p>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="results-footer">
        <div className="results-container">
          <div className="results-footer-inner">
            <span>© 2024 Government of India. All Rights Reserved.</span>
            <span>{t.helpline}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Results;

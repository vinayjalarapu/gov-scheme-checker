import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Form from "../components/Form";
import LanguageSelector from "../components/LanguageSelector";
import { checkEligibility } from "../services/api";
import "./Home.css";

const Home = ({ lang, setLang, t }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError("");
    try {
      const result = await checkEligibility(formData);
      navigate("/results", {
        state: { schemes: result.data, formData, lang },
      });
    } catch (err) {
      setError(
        err?.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      {/* Top Government Bar */}
      <div className="gov-topbar">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/60px-Emblem_of_India.svg.png"
          alt="Emblem of India"
          className="gov-emblem"
        />
        <div className="gov-topbar-text">
          <span className="gov-topbar-hi">भारत सरकार</span>
          <span className="gov-topbar-en">Government of India</span>
        </div>
        <div className="gov-topbar-right">
          <span className="accessibility-text">A- A A+</span>
        </div>
      </div>

      {/* Main Header */}
      <header className="gov-header">
        <div className="gov-header-inner">
          <div className="gov-header-logo">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/60px-Emblem_of_India.svg.png"
              alt="India"
              className="header-emblem"
            />
            <div>
              <h1 className="gov-title">{t.appTitle}</h1>
              <p className="gov-subtitle">{t.appSubtitle}</p>
            </div>
          </div>
          <div className="gov-header-lang">
            <LanguageSelector currentLang={lang} onSelect={setLang} t={t} />
          </div>
        </div>
      </header>

      {/* Orange Stripe */}
      <div className="gov-stripe">
        <span>🇮🇳 {t.tagline}</span>
      </div>

      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <span>Home</span>
          <span className="breadcrumb-sep">›</span>
          <span>Scheme Eligibility</span>
        </div>
      </div>

      {/* Main Content */}
      <main className="home-main">
        <div className="container">
          {/* Info Banner */}
          <div className="info-banner">
            <div className="info-banner-icon">ℹ️</div>
            <div>
              <strong>How it works:</strong> Answer 3 simple steps → Get a list of all Central & State schemes you qualify for → Apply directly from the results page.
            </div>
          </div>

          {error && (
            <div className="error-banner">
              ⚠️ {error}
            </div>
          )}

          <div className="home-layout">
            {/* Form */}
            <div className="form-section">
              <Form t={t} lang={lang} onSubmit={handleSubmit} loading={loading} />
            </div>

            {/* Sidebar */}
            <aside className="home-sidebar">
              <div className="sidebar-card">
                <h3 className="sidebar-title">📌 Quick Info</h3>
                <ul className="sidebar-list">
                  <li>✅ 15+ Central Government Schemes</li>
                  <li>✅ State-specific schemes included</li>
                  <li>✅ Instant eligibility check</li>
                  <li>✅ Direct links to apply online</li>
                  <li>✅ Available in 5 languages</li>
                </ul>
              </div>

              <div className="sidebar-card">
                <h3 className="sidebar-title">🏷️ Scheme Categories</h3>
                <div className="category-tags">
                  {["Agriculture", "Health", "Education", "Employment", "Housing", "Finance", "Women & Child", "Social Welfare"].map(cat => (
                    <span key={cat} className="cat-tag">{cat}</span>
                  ))}
                </div>
              </div>

              <div className="sidebar-card helpline-card">
                <h3 className="sidebar-title">📞 Need Help?</h3>
                <p className="helpline-num">1800-XXX-XXXX</p>
                <p className="helpline-sub">Toll Free | Mon–Sat 9AM–6PM</p>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="gov-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-logo">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/60px-Emblem_of_India.svg.png"
                alt="India"
                style={{ width: 36 }}
              />
              <div>
                <strong>Government of India</strong>
                <small>Digital India Initiative</small>
              </div>
            </div>
            <div className="footer-links">
              <a href="https://india.gov.in" target="_blank" rel="noreferrer">india.gov.in</a>
              <a href="https://digitalindia.gov.in" target="_blank" rel="noreferrer">digitalindia.gov.in</a>
              <a href="https://mygov.in" target="_blank" rel="noreferrer">mygov.in</a>
            </div>
          </div>
          <div className="footer-note">
            {t.footerNote}
          </div>
          <div className="footer-bottom">
            <span>© 2024 Government of India. All Rights Reserved.</span>
            <span>Last Updated: December 2024</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

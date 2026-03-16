import { useState } from "react";
import { INCOME_RANGES, STATES } from "../translations";
import "./Form.css";

const TOTAL_STEPS = 3;

const Form = ({ t, lang, onSubmit, loading }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    state: "",
    income: "",
    occupation: "",
    aadhaar: "",
  });
  const [errors, setErrors] = useState({});

  const handle = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validateStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = "Please enter your name.";
      if (!formData.age || isNaN(formData.age) || formData.age < 1 || formData.age > 120)
        newErrors.age = "Please enter a valid age.";
      if (!formData.gender) newErrors.gender = "Please select your gender.";
    }
    if (step === 2) {
      if (!formData.state) newErrors.state = "Please select your state.";
      if (!formData.income) newErrors.income = "Please select income range.";
    }
    if (step === 3) {
      if (!formData.occupation) newErrors.occupation = "Please select your occupation.";
      if (formData.aadhaar && !/^\d{12}$/.test(formData.aadhaar))
        newErrors.aadhaar = "Aadhaar must be exactly 12 digits.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = () => {
    if (!validateStep()) return;
    const selectedIncome = INCOME_RANGES.find((r) => r.label === formData.income);
    onSubmit({
      name: formData.name,
      age: parseInt(formData.age),
      gender: formData.gender,
      state: formData.state,
      income: selectedIncome ? selectedIncome.value : 0,
      occupation: formData.occupation,
      aadhaar: formData.aadhaar,
    });
  };

  const occupationMap = {
    Farmer: t.farmer,
    Student: t.student,
    Worker: t.worker,
    Unemployed: t.unemployed,
    "Private Employee": t.privateEmployee,
  };

  return (
    <div className="form-card">
      {/* Progress Bar */}
      <div className="progress-header">
        <div className="step-indicator">
          {t.step} {step} {t.of} {TOTAL_STEPS}
        </div>
        <div className="progress-bar-wrap">
          <div className="progress-bar" style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} />
        </div>
        <div className="step-dots">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`step-dot ${s <= step ? "done" : ""} ${s === step ? "active" : ""}`}>
              {s < step ? "✓" : s}
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Personal Info */}
      {step === 1 && (
        <div className="form-step">
          <h2 className="step-title">
            <span className="step-icon">👤</span> {t.personalInfo}
          </h2>

          <div className="field-group">
            <label className="field-label">{t.yourName} *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handle}
              placeholder={t.enterName}
              className={`field-input ${errors.name ? "error" : ""}`}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="field-group">
            <label className="field-label">{t.yourAge} *</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handle}
              placeholder={t.enterAge}
              min="1"
              max="120"
              className={`field-input ${errors.age ? "error" : ""}`}
            />
            {errors.age && <span className="field-error">{errors.age}</span>}
          </div>

          <div className="field-group">
            <label className="field-label">{t.gender} *</label>
            <div className="radio-group">
              {[
                { val: "Male", label: t.male, icon: "👨" },
                { val: "Female", label: t.female, icon: "👩" },
                { val: "Other", label: t.other, icon: "🧑" },
              ].map((opt) => (
                <label
                  key={opt.val}
                  className={`radio-card ${formData.gender === opt.val ? "selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="gender"
                    value={opt.val}
                    checked={formData.gender === opt.val}
                    onChange={handle}
                  />
                  <span className="radio-icon">{opt.icon}</span>
                  <span className="radio-label">{opt.label}</span>
                </label>
              ))}
            </div>
            {errors.gender && <span className="field-error">{errors.gender}</span>}
          </div>
        </div>
      )}

      {/* Step 2: Location & Income */}
      {step === 2 && (
        <div className="form-step">
          <h2 className="step-title">
            <span className="step-icon">📍</span> {t.locationInfo}
          </h2>

          <div className="field-group">
            <label className="field-label">{t.yourState} *</label>
            <select
              name="state"
              value={formData.state}
              onChange={handle}
              className={`field-input ${errors.state ? "error" : ""}`}
            >
              <option value="">{t.selectState}</option>
              {STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {errors.state && <span className="field-error">{errors.state}</span>}
          </div>

          <div className="field-group">
            <label className="field-label">{t.annualIncome} *</label>
            <div className="income-grid">
              {INCOME_RANGES.map((range) => (
                <label
                  key={range.label}
                  className={`income-card ${formData.income === range.label ? "selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="income"
                    value={range.label}
                    checked={formData.income === range.label}
                    onChange={handle}
                  />
                  <span>{t[range.label]}</span>
                </label>
              ))}
            </div>
            {errors.income && <span className="field-error">{errors.income}</span>}
          </div>
        </div>
      )}

      {/* Step 3: Occupation & Aadhaar */}
      {step === 3 && (
        <div className="form-step">
          <h2 className="step-title">
            <span className="step-icon">💼</span> {t.occupationInfo}
          </h2>

          <div className="field-group">
            <label className="field-label">{t.occupation} *</label>
            <div className="occ-grid">
              {Object.entries(occupationMap).map(([val, label]) => {
                const icons = { Farmer: "🌾", Student: "🎓", Worker: "🔧", Unemployed: "🏠", "Private Employee": "💻" };
                return (
                  <label
                    key={val}
                    className={`occ-card ${formData.occupation === val ? "selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="occupation"
                      value={val}
                      checked={formData.occupation === val}
                      onChange={handle}
                    />
                    <span className="occ-icon">{icons[val]}</span>
                    <span className="occ-label">{label}</span>
                  </label>
                );
              })}
            </div>
            {errors.occupation && <span className="field-error">{errors.occupation}</span>}
          </div>

          <div className="field-group">
            <label className="field-label">
              {t.aadhaar} <span className="optional">(Optional)</span>
            </label>
            <input
              type="text"
              name="aadhaar"
              value={formData.aadhaar}
              onChange={handle}
              placeholder={t.enterAadhaar}
              maxLength={12}
              className={`field-input ${errors.aadhaar ? "error" : ""}`}
            />
            {errors.aadhaar && <span className="field-error">{errors.aadhaar}</span>}
            <p className="field-hint">🔒 {t.aadhaarNote}</p>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="form-nav">
        {step > 1 && (
          <button className="btn-secondary" onClick={prevStep} disabled={loading}>
            ← {t.back}
          </button>
        )}
        {step < TOTAL_STEPS ? (
          <button className="btn-primary" onClick={nextStep}>
            {t.next} →
          </button>
        ) : (
          <button className="btn-submit" onClick={handleSubmit} disabled={loading}>
            {loading ? (
              <span>⏳ {t.checking}</span>
            ) : (
              <span>🔍 {t.checkEligibility}</span>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default Form;

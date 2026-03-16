# 🇮🇳 Gov Scheme Eligibility Checker

A full-stack MERN application that helps Indian citizens discover government welfare schemes they are eligible for — available in 5 languages.

---

## 📁 Project Structure

```
scheme-checker/
├── client/                   # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Form.jsx          # Multi-step eligibility form
│   │   │   ├── Form.css
│   │   │   ├── SchemeCard.jsx    # Individual scheme result card
│   │   │   ├── SchemeCard.css
│   │   │   ├── LanguageSelector.jsx
│   │   │   └── LanguageSelector.css
│   │   ├── pages/
│   │   │   ├── Home.jsx          # Landing + form page
│   │   │   ├── Home.css
│   │   │   ├── Results.jsx       # Results page with scheme cards
│   │   │   └── Results.css
│   │   ├── services/
│   │   │   └── api.js            # Axios API service
│   │   ├── translations.js       # Multi-language dictionary
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── server/                   # Node.js + Express backend
    ├── models/
    │   └── Scheme.js             # Mongoose schema
    ├── routes/
    │   └── schemeRoutes.js       # API routes
    ├── controllers/
    │   └── schemeController.js   # Business logic
    ├── data/
    │   ├── schemes.js            # 15 sample government schemes
    │   └── seed.js               # DB seeder script
    ├── server.js                 # Express entry point
    ├── .env                      # Environment variables
    └── package.json
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)
- npm

---

### 1. Clone / Navigate to project

```bash
cd scheme-checker
```

---

### 2. Setup Backend

```bash
cd server
npm install
```

Create/verify `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/gov-scheme-checker
```

**Seed the database with sample schemes:**
```bash
npm run seed
```

**Start the backend server:**
```bash
npm run dev      # development with nodemon
# OR
npm start        # production
```

Server runs at: `http://localhost:5000`

---

### 3. Setup Frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at: `http://localhost:3000`

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/schemes/check` | Check eligibility based on user data |
| GET | `/api/schemes/all` | Get all active schemes |
| GET | `/api/schemes/:id` | Get a specific scheme by ID |

### POST `/api/schemes/check` — Request Body

```json
{
  "age": 35,
  "gender": "Male",
  "occupation": "Farmer",
  "income": 150000,
  "state": "Telangana"
}
```

### Response

```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "...",
      "name": "PM-KISAN Samman Nidhi",
      "description": "...",
      "occupation": ["Farmer"],
      "incomeLimit": 200000,
      "minAge": 18,
      "maxAge": 120,
      "gender": ["All"],
      "states": ["All"],
      "documentsRequired": ["Aadhaar Card", "Land Records", "..."],
      "applyLink": "https://pmkisan.gov.in",
      "category": "Agriculture"
    }
  ]
}
```

---

## 🗃️ MongoDB Scheme Schema

```js
{
  name: String,                    // Scheme name (English)
  nameTranslations: {              // Translated names
    hi: String,                    // Hindi
    te: String,                    // Telugu
    mr: String,                    // Marathi
    ta: String                     // Tamil
  },
  description: String,
  descriptionTranslations: { hi, te, mr, ta },
  ministry: String,
  occupation: [String],            // ["Farmer","Student","All",...]
  incomeLimit: Number,             // Max annual income in INR
  minAge: Number,
  maxAge: Number,
  gender: [String],                // ["Male","Female","All"]
  states: [String],                // ["All"] or ["Telangana",...]
  documentsRequired: [String],
  applyLink: String,               // Official government URL
  category: String,                // Agriculture, Health, Education...
  isActive: Boolean
}
```

---

## 🌍 Languages Supported

| Code | Language |
|------|----------|
| en | English |
| hi | हिंदी (Hindi) |
| te | తెలుగు (Telugu) |
| mr | मराठी (Marathi) |
| ta | தமிழ் (Tamil) |

---

## 📋 Sample Schemes Included

1. **PM-KISAN Samman Nidhi** — ₹6,000/year for farmers
2. **Pradhan Mantri Awas Yojana** — Housing for urban poor
3. **Ayushman Bharat PM-JAY** — ₹5 lakh health insurance
4. **PM Scholarship Scheme** — For students
5. **National Scholarship Portal** — Multiple scholarships
6. **Pradhan Mantri Mudra Yojana** — Loans up to ₹10 lakh
7. **Sukanya Samriddhi Yojana** — Savings for girl child
8. **Mahatma Gandhi NREGA** — 100 days guaranteed employment
9. **PM Ujjwala Yojana** — Free LPG for BPL women
10. **Atal Pension Yojana** — Pension for unorganised workers
11. **Dr. YSR Rythu Bharosa** — AP farmer support ₹13,500/year
12. **Telangana Rythu Bandhu** — ₹10,000/acre/season for farmers
13. **Beti Bachao Beti Padhao** — Girl child welfare
14. **PM SVANidhi** — Loans for street vendors
15. **Kisan Credit Card** — Low-interest credit for farmers

---

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, React Router DOM |
| Styling | CSS Modules (Gov-style design) |
| HTTP Client | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Dev Tools | Nodemon |

---

## 📱 User Flow

1. Open app → Select language (EN/HI/TE/MR/TA)
2. **Step 1**: Enter Name, Age, Gender
3. **Step 2**: Select State, Income Range
4. **Step 3**: Select Occupation, Aadhaar (optional)
5. Click **Check Eligibility** → Results page
6. Browse scheme cards with category filters
7. Click **Apply Now** → Redirects to official government portal

---

## 💡 Adding More Schemes

Edit `server/data/schemes.js` and add new scheme objects, then re-run:

```bash
cd server && npm run seed
```

---

## 🤝 Contributing

Pull requests welcome. For major changes, open an issue first.

---

*Built for Digital India — helping citizens access their rights.*

# 🛡️ Hybrid Android Malware Detection System

An enterprise-grade, full-stack Academic Project leveraging **Machine Learning (XGBoost/Random Forest)**, **Static Analysis**, and **Dynamic Behavior Extraction** to accurately predict and detect Android zero-day malware.

## 🚀 Key Features

- **High Accuracy (~96.8%):** State-of-the-art predictive model utilizing tree-based ensembles on extensive categorical arrays.
- **Feature Fusion Engine:** Merges behavioral network intents and static XML manifestations to generate high-confidence risk scores.
- **Modern Dashboard:** Built using React.js, Tailwind CSS, and Recharts, offering an incredibly smooth and responsive analytical UI.
- **REST API:** Robust Python Flask bridge coordinating unpacking, static tracing, and prediction pipelines seamlessly.

## 🛠️ Technology Stack

- **Frontend:** React.js, TypeScript, Vite, Tailwind CSS
- **Backend:** Python 3.9+, Flask, Androguard (Static Parsing)
- **Machine Learning Layer:** Scikit-Learn, XGBoost, Pandas, NumPy, Pickle

## 📦 How to Run it Locally

### 1. Start the Flask Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

### 2. Start the React Frontend
```bash
cd frontend
npm install
npm run dev
```

*Head over to your local host (usually `http://localhost:5173`) to view the application live and upload an APK.*

---

*Academic Project - Built with ❤️ for Computer Science & Engineering.*

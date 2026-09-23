# MediVision AI — Frontend Redesign Notes

## Run
    # backend
    cd backend && uvicorn app.main:app --reload --port 8000
    # frontend
    cd frontend && npm install && npm run dev   # http://localhost:5173

Optional: set `VITE_API_URL` to point at a different backend (default `http://127.0.0.1:8000/api`).

## Routes
Public: `/`, `/about`, `/services`, `/contact`, `/privacy`, `/terms`, `/login`, `/register`
App (login required): `/dashboard`, `/symptom-checker`, `/result`, `/history`, `/profile`, `/settings`
Old URLs `/prediction` and `/reports` redirect to the new pages.

## Backend integration
- `GET /api/symptoms` and `POST /api/predict` are used as-is (`src/services/predictionService.js`).
- `/api/auth/*` are placeholders, so auth stays browser-based (`src/context/AuthContext.jsx`).
  When real auth exists, only that file needs to change.
- History is stored in the browser under the original key `medivision_prediction_history`.
- `src/data/diseaseProfiles.json` is generated from `backend/app/ml/Training.csv`
  (symptoms present in >50% of each condition's records). Regenerate it if you retrain on new data.

## Not connected (shows an honest "not available yet" message)
Google sign-in, forgot password, contact form (set `CONTACT_EMAIL` in `src/config.js` to enable mailto).

## Fixes
- Logout no longer deletes the account.
- `tailwindcss` and `@tailwindcss/vite` added to `frontend/package.json`.

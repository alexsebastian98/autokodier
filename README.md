# AutoKodier

AutoKodier is a bilingual (English and German) clinical autocoding web app that helps convert free-text clinical notes into ICD-10-GM diagnosis suggestions.

It is designed as a practical coding assistant for medical teams, coders, and hospital workflows where coding quality and speed directly affect documentation quality and reimbursement.

## What This App Is About

Hospitals and clinics often document encounters in unstructured notes. Turning those notes into billing-ready diagnosis codes is repetitive and time-sensitive.

AutoKodier demonstrates a modern workflow where clinicians can:
- paste a note,
- receive top ICD-10-GM suggestions with confidence,
- accept selected codes,
- export accepted diagnoses as a FHIR bundle.

## What It Does

### 1) Clinical note autocoding
- Accepts free-text note input on the Coder page.
- Calls a FastAPI backend endpoint (`/api/code`).
- Returns top 5 ICD-10-GM suggestions with confidence and category.

### 2) Suggestion review and acceptance
- Displays code cards with code, description, category, and confidence bar.
- Allows accepting/removing codes per active note.
- Prevents duplicate acceptance of the same code.

### 3) FHIR export
- Exports accepted codes as a JSON FHIR Bundle.
- Uses `Condition` resources in a `Bundle` for downstream interoperability demos.

### 4) Activity tracking and analytics
- Dashboard metrics: coded today, average confidence, time saved, pending/error rate.
- History table with category filter and confidence sorting.
- Analytics charts for confidence trend, volume, and chapter distribution.

### 5) English and German UI
- Runtime language switcher (EN/DE) in the top bar.
- Localized labels, toasts, table headers, chart titles, and date formatting.
- Bilingual example notes.

## How It Helps Doctors and Clinical Teams

- Reduces administrative burden by speeding up diagnosis coding support.
- Improves consistency by surfacing structured, repeatable coding suggestions.
- Supports decision confidence with visible confidence scores.
- Improves coding handoff between clinicians and coding teams.
- Provides transparent traceability via history and analytics views.
- Enables interoperability-ready export using FHIR format.

Note: This project is a demonstration and not a certified clinical decision or billing system.

## Elements Used To Build This App

## Frontend
- React 18
- Vite 5
- Tailwind CSS 3
- Zustand (state management + session persistence)
- React Router DOM
- Recharts (charts/visual analytics)
- Axios (API client)
- React Hot Toast (notifications)

## Backend
- Python 3
- FastAPI
- Pydantic
- Uvicorn
- Transformers (optional tokenizer path, with fallback behavior)
- Torch (for transformer runtime environments)

## UI Elements and Modules
- Layout shell: sidebar + top bar + routed content area
- Metric cards
- Code suggestion cards
- Confidence progress bars
- Charts (bar, line, pie)
- Filterable/sortable history table
- Toast notifications
- FHIR bundle export utility

## Project Structure

- `src/pages` - Dashboard, Coder, History, Analytics
- `src/components/layout` - Layout shell, sidebar, top bar
- `src/components/ui` - Reusable cards, bars, toast provider
- `src/components/charts` - Analytics chart components
- `src/store` - Zustand store and app actions
- `src/services` - API layer
- `src/utils` - formatters and FHIR export
- `src/i18n` - translation dictionary and translation hook
- `backend` - FastAPI server, ICD scoring mock logic, requirements

## API Endpoints

- `GET /health`
- `POST /api/code`
- `POST /api/validate`
- `GET /api/stats`

## Run Locally

## 1) Backend terminal

```powershell
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## 2) Frontend terminal

```powershell
npm install
npm run dev
```

Open: http://localhost:3000

## Notes

- Frontend expects backend at `http://localhost:8000`.
- If transformer dependencies are unavailable, tokenizer logic falls back to regex word token counting.
- Build artifacts can be regenerated with `npm run build`.

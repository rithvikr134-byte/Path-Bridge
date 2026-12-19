# PathBridge

A clean, modern student prototype connecting young people (ages 16–24) with education, skill training, internships, employment, and community support services to prevent NEET (Not in Education, Employment, or Training) outcomes — aligned with **UN SDG 8 (Decent Work and Economic Growth, Target 8.6)**.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 5**
- **Tailwind CSS 3**
- **Lucide React** (icons)
- **Recharts** (simple interactive charts)
- **LocalStorage** (`pathbridge_state_v1`) for client-side persistence

## Main Sections

1. **Home Page** — Introduction to PathBridge, how it works, live snapshot, and UN SDG 8 spotlight.
2. **Young Person Dashboard** — Pathway readiness progress bar, interactive milestone goals (add, check off, delete), recommended next steps, goal category donut chart, and weekly activity bar chart.
3. **Early-Signal Dashboard** — Adviser monitor with priority KPIs, risk distribution & signal-factor charts, filterable/searchable youth list, outreach note saving, and direct referral creation.
4. **Opportunities Hub** — Education, skill training, internships, and jobs with search, category & mode filters, bookmarking, applying, and detail modals.
5. **Service Directory** — Local support organisations (Career Guidance, Mental Health, Financial Aid, Education Access, Digital Skills, Housing & Basics) with quick help/referral actions.
6. **Support Request** — Validated form to contact an adviser (saves to LocalStorage and optionally creates a trackable referral) plus recent request history.
7. **Referral & Follow-up** — Pipeline summary & bar chart, one-click conversion of new support requests into referrals, status tracking, progress bars, follow-up notes timeline, and new referral modal.

## Run Locally

> Requires **Node.js** (v18 or newer) and `npm`.

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite (typically `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Reset Demo Data

Use the **Reset Demo Data** button at the bottom of the sidebar anytime to restore the original sample data in `localStorage`.

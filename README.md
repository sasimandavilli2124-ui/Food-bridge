# FoodBridge — Connecting Extra Food with People in Need

> **College Demonstration Notice:** FoodBridge is strictly an interactive academic demonstration project using simulated sample data and browser `localStorage`. It is not a live food distribution service, and no paid APIs or external databases are required.

---

## Technology Stack

- **Frontend:** React 19, Vite, TypeScript / JavaScript, HTML5, Tailwind CSS
- **Charts & Analytics:** Chart.js (`chart.js/auto`)
- **Icons:** Lucide Icons (`lucide-react`)
- **State & Persistence:** React Context + Browser `localStorage` + Realistic Sample JSON Data
- **Hosting Ready:** Zero-config static SPA build (`dist/`) ready for **Vercel**

---

## Features & Pages Included

1. **Home Page** — Hero (*"Share Food, Spread Hope."*), sample demonstration impact metrics, featured food donations, how it works, donor/NGO benefits, and demo testimonials.
2. **About Us** — Project overview, four user roles, and frontend demonstration architecture.
3. **Login** — Validated login + 1-click demo credential cards for all four roles.
4. **Registration** — Donor, NGO/Receiver, and Volunteer sign-up with manual address & optional browser GPS coordinates (public Admin registration is disabled).
5. **Donor Dashboard** — Donation counts, incoming NGO request approval/rejection, expiry warning management, and recent activity.
6. **NGO / Receiver Dashboard** — Active food requests, direct pickup scheduling, received confirmation, and rating/review submission.
7. **Volunteer Dashboard** — Optional demonstration dispatch module with live status progression (`Assigned` → `En Route` → `Picked Up` → `Delivered`).
8. **Admin Dashboard** — Seeded admin-only view with 8 KPIs, interactive Chart.js charts (Category Doughnut, Monthly Trend, Status Distribution), user active/suspend controls, CSV report download, and **Reset Demo Data**.
9. **Donate Food** — Detailed donation form with category, quantity, quality, freshness, preparation/expiry timestamps, image upload/preview, and location fields.
10. **Available Food** — Live search, category filter tabs, city filter, expiry countdowns, and detail modal.
11. **Request Food** — Quantity-validated NGO request form that automatically blocks expired, completed, or insufficient-quantity items.
12. **Donation Tracking** — 6-step visual progress timeline from donation creation to final completion.
13. **Donation History** — Filterable history table, verified NGO reviews, and CSV export.
14. **Contact Us** — Validated inquiry form with confirmation feedback.

Additional capabilities:
- **Multilingual UI:** Instant switching between **English**, **Telugu (తెలుగు)**, and **Hindi (हिन्दी)** without reloading.
- **Dark Mode:** Accessible light/dark theme switcher persisted in `localStorage`.
- **In-App Notifications:** Unread count badge and interactive notification drawer triggered on requests, approvals, expiry warnings, pickup updates, and completions.
- **Reset Demo Data:** Available in both the Admin Dashboard and Footer to restore the initial sample dataset at any time.

---

## Sample Demo Accounts

| Role | Email | Password |
| :--- | :--- | :--- |
| **Donor** | `donor@foodbridge.demo` | `Donor@123` |
| **NGO / Receiver** | `ngo@foodbridge.demo` | `Ngo@123` |
| **Volunteer (Optional)** | `volunteer@foodbridge.demo` | `Volunteer@123` |
| **Admin (Seeded Only)** | `admin@foodbridge.demo` | `Admin@123` |

---

## Project Structure

```text
FoodBridge/
├── index.html
├── package.json
├── vercel.json
├── vite.config.ts
├── README.md
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── types.ts
    ├── assets/images/        # Local food & community imagery
    ├── components/           # Navbar, Footer, FoodCard, ChartPanel, StatusBadge, Modal
    ├── context/AppContext.tsx # Central state, localStorage sync, workflow & expiry logic
    ├── data/
    │   ├── demoData.ts       # Sample users, donations, requests, assignments, reviews
    │   └── translations.ts   # English, Telugu, and Hindi dictionary
    ├── pages/                # All application pages & role dashboards
    └── utils/crypto.ts       # Client-side SHA-256 credential hashing
```

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Deploying to Vercel

1. Push this project folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "FoodBridge college demonstration app"
   git branch -M main
   git remote add origin https://github.com/<your-username>/foodbridge.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your GitHub repository.
3. Vercel automatically detects Vite using `vercel.json`:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. No environment variables, paid APIs, or external database setup are required.

# 🐟 KDT Sea Food — Fisheries Employee & Catch Management System

A full-featured fisheries operations management platform for managing employees, daily catch, material expenses, fish pricing, and weekly settlement invoices.

---

## 📁 Project Structure

```
Fish-Employee/
└── Employee_Management/     ← The Vite + React app lives here
    ├── src/
    │   ├── Pages/           ← All page components
    │   ├── components/      ← Reusable UI + Layout + Employee components
    │   ├── context/         ← AuthContext & DataContext (localStorage)
    │   ├── data/            ← store.js (CRUD layer) + constants.js
    │   └── main.jsx         ← App entry point
    ├── vercel.json          ← Vercel SPA routing config
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Deploying to Vercel

> **Important:** The app is inside the `Employee_Management` subdirectory.

### Steps:
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → Import the repo
3. In **"Configure Project"**, set **Root Directory** to: `Employee_Management`
4. Framework Preset: **Vite** (auto-detected)
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click **Deploy** — done ✅

The `vercel.json` inside `Employee_Management/` handles SPA routing (all paths serve `index.html`).

---

## 🛠️ Running Locally

```bash
cd Employee_Management
npm install
npm run dev
```

Open `http://localhost:5173` — sign in with any email + any password.

---

## 🧩 Features

| Module | Description |
|--------|-------------|
| **Dashboard** | Today's stats, weekly overview, quick actions, recent activity |
| **Employees** | Add/delete employees, search, weekly balance snapshot |
| **Employee Profile** | Full history: catch, expenses, invoices by tab |
| **Daily Catch** | Record catch entries (employee + fish variety + weight) per day |
| **Fish Pricing** | Enter price per variety → auto-cascades to all employees' catch |
| **Expenses** | Issue diesel, petrol, boat materials, food, allowance per employee |
| **Seller Invoice** | Weight-only invoice to send with fish consignment |
| **Daily Invoice** | Employee invoice: provisional → finalized as prices come in |
| **Weekly Settlement** | Week-by-week totals, settle/unsettle, printable |
| **Settings** | Manage fish varieties, export/import/clear data |

---

## 🎨 Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS v4** with custom brand tokens
- **React Router v7** for client-side routing
- **date-fns** for date arithmetic
- **Lucide React** for icons
- **localStorage** for data persistence (no backend required)

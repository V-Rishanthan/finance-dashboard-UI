# Obsidian Ledger - Financial Dashboard

![Dashboard Preview](placeholder.png)

A production-grade, visually exceptional single-page financial dashboard application built with modern React.

## 🚀 Technical Stack
- **Framework**: React.js (Vite)
- **State Management**: Redux Toolkit (`createSlice`, `useSelector`)
- **Styling**: Tailwind CSS v4 (Custom UI tokens, Dark Mode, Animations)
- **Routing**: React Router DOM v6
- **Data Visualization**: Recharts
- **Date Handling**: date-fns
- **Icons**: Lucide React

## ✨ Features
- **Dashboard Overview**:
  - Live summary cards for Balance, Income, and Expenses with Sparkline charts.
  - Interactive 6-month area chart comparing income vs. expenses.
  - Donut pie chart detailing categorical spending behavior.
- **Transactions Manager**:
  - Performant data grid with smart pagination (10 items per page).
  - Robust faceted search:
    - Text search by description.
    - Dropdown filters for Type (Income/Expense) and Category.
    - Sorting by Date or Amount.
  - Administrative Add/Edit/Delete capabilities through a beautiful responsive modal.
- **Financial Insights**:
  - Highlighted metrics such as "Top Expense Category", "Month-over-Month Change", and "Income vs Expense Ratio".
- **Role-Based UI Simulation**:
  - Toggle between `Admin` (full CRUD access) and `Viewer` (read-only visualization).
  - UI seamlessly removes action controls when in Viewer mode.
- **Exquisite UX/UI**:
  - "Obsidian" Dark-first theme with smooth glassmorphism rendering.
  - Custom React Hook (`useCountUp`) for numerical ticker animations.
  - Custom non-blocking Toast Notification system.
  - Perfect responsiveness bridging mobile drawer navigation to desktop sidebars.

## 🛠 Setup & Installation

Ensure you have Node.js installed.

1. **Install dependencies:**
```bash
npm install
```

2. **Start the development server:**
```bash
npm run dev
```

3. **Build for production:**
```bash
npm run build
```

## 🏗 Architecture Overview

State is managed via **Redux Toolkit** and strictly compartmentalized into domain slices:
- `transactionsSlice.js`: Contains the raw canonical list of financial entries. It exposes standard actions (`addTransaction`, `updateTransaction`, `deleteTransaction`).
- `filtersSlice.js`: Holds all current table/search filter states. Ensures navigation does not reset filters unless explicit.
- `roleSlice.js`: Governs "viewer" or "admin" identity (simulated RBAC). Persisted locally.
- `themeSlice.js`: Controls "dark"/"light" mode class interpolation. Persisted locally.

All derived logic, mapping, and heavy UI computation (e.g. chart mapping, highest spending category logic) is isolated structurally via `reselect` mapping inside `selectors.js`. This guarantees that React views remain 100% declarative and purely representational without cluttered business logic.

## 🌗 Theming Engine
We implement a bespoke Dark Mode relying uniquely on the modern `document.documentElement.classList` approach combined with Tailwind. The theme configuration extends to custom root variables (`var(--color-obsidian)`) and `@property` for advanced CSS GPU animations (gradient borders).

## 📁 File Structure
```
src/
├── components/     # App-wide UI fragments (Header, Sidebar, Modal, Toast)
├── data/           # Mock JSON logic and realistic payload builders
├── hooks/          # React Custom Hooks (useCountUp, useToast)
├── pages/          # Primary mapped Route Views (Dashboard, Transactions)
├── store/          # Redux Architecture (Store configure, Slices, Selectors)
├── utils/          # Cross-cutting concerns (Constants, Formatter utilities)
├── App.jsx         # Router orchestrator
├── index.css       # Tailwind entry and raw global aesthetics
└── main.jsx        # App mounting and strict mode root
```

## 🧠 Approach & Limitations

**The goal** was to present a fully realized UI experience matching the "bloomberg terminal meets modern fintech" aesthetic prompt. Every aspect from hover states to staggered animation delays was handcrafted.

Because this is a frontend-only task:
- IDs are generated via cryptographic/random strings depending on browser capability.
- Form submissions mutate a Redux store synced initially with a seed file, meaning hard-refresh will reset `Transactions`, but `Theme` and `Role` persist via `localStorage` as requested.
- Realistic complex filter permutations function seamlessly using chained Redux actions and derived UI state mappings without ever directly mutating the `items` repository array.

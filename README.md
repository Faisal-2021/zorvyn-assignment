# Finance Dashboard UI

A clean, interactive finance dashboard for tracking and understanding personal financial activity. Built as a single-page application with role-based UI, transaction management, spending insights, and data visualizations.

## Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Zustand** for state management (with localStorage persistence)
- **Recharts** for data visualizations
- **date-fns** for date formatting
- **Vite** as the build tool

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

The app runs at `http://localhost:5173` by default.

## Features

### 1. Dashboard Overview
- **Summary cards** showing Total Balance, Income, Expenses, and Savings Rate
- **Balance trend chart** — line chart tracking balance over time
- **Spending breakdown** — pie chart of expenses by category
- **Recent transactions** — quick view of latest activity

### 2. Transactions
- Full transaction table with date, description, category, type, and amount
- **Search** by description text
- **Filter** by category and type (income/expense)
- **Sort** by date or amount (ascending/descending)
- **Add** new transactions via a dialog form (admin only)
- **Edit** existing transactions inline (admin only)
- **Delete** transactions (admin only)
- **Export to CSV** for offline use
- Empty state with helpful message when no results match

### 3. Role-Based UI
Two simulated roles switchable via a dropdown in the top bar:
- **Admin** — full access: can add, edit, and delete transactions
- **Viewer** — read-only: action buttons are hidden

No backend auth is involved; roles are toggled client-side for demonstration.

### 4. Insights
- Current month vs previous month spending comparison with percentage change
- Highest spending category detection
- Top 2 expense categories breakdown
- Human-readable insights like *"You spent 18% more on Food compared to last month"*
- Monthly comparison bar chart

### 5. Dark Mode
Toggle between light and dark themes. Preference is persisted to localStorage.

## Project Structure

```
src/
  components/
    dashboard/      — SummaryCards, BalanceTrend, SpendingBreakdown, RecentTransactions
    layout/         — AppSidebar, TopBar, DashboardLayout
    transactions/   — TransactionTable, TransactionFilters, AddTransactionDialog, EditTransactionDialog
    ui/             — Reusable primitives (Button, Card, Input, Dialog, etc.)
  data/             — Mock transaction data and type definitions
  hooks/            — Custom hooks (e.g., useMobile)
  pages/            — Route-level components (Dashboard, Transactions, Insights, NotFound)
  store/            — Zustand store with state, actions, and derived hooks
  utils/            — Formatters, CSV export, and general helpers
```

## State Management

The app uses a single Zustand store (`src/store/useStore.ts`) that manages:

- **Transactions array** — the source of truth for all financial data
- **Filters** — search term, category, type, sort field, and sort direction
- **Role** — current user role (admin or viewer)
- **Theme** — light or dark mode preference

Derived values (filtered transactions, totals, savings rate) are computed via custom hooks with `useMemo` to avoid unnecessary recalculations. The store uses Zustand's `persist` middleware to save state to localStorage.

## Design Decisions

- **No backend** — all data is mock/static, stored in-memory and persisted to localStorage. This keeps the project focused on frontend quality.
- **Zustand over Context** — chosen for its minimal boilerplate, built-in persistence, and clean separation of state from UI components.
- **Recharts** — lightweight charting library that integrates naturally with React's component model.
- **Tailwind CSS** — utility-first approach keeps styles co-located with markup and avoids CSS file sprawl. Semantic design tokens are defined in `index.css` for consistency.
- **Role simulation** — roles are toggled via a simple dropdown rather than implementing auth, which keeps the focus on UI behavior differences.

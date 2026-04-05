import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useMemo } from "react";
import {
  Transaction,
  mockTransactions,
  TransactionCategory,
  TransactionType,
} from "@/data/transactions";

export type Role = "admin" | "viewer";
export type Theme = "light" | "dark";
export type SortField = "date" | "amount";
export type SortDir = "asc" | "desc";

export interface Filters {
  search: string;
  category: TransactionCategory | "all";
  type: TransactionType | "all";
  sortField: SortField;
  sortDir: SortDir;
}

interface TransactionActions {
  addTransaction: (t: Omit<Transaction, "id">) => void;
  updateTransaction: (id: string, patch: Partial<Omit<Transaction, "id">>) => void;
  deleteTransaction: (id: string) => void;
}

interface FilterActions {
  setFilter: (patch: Partial<Filters>) => void;
  resetFilters: () => void;
}

interface AppState extends TransactionActions, FilterActions {
  transactions: Transaction[];
  filters: Filters;
  role: Role;
  theme: Theme;
  setRole: (role: Role) => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const DEFAULT_FILTERS: Filters = {
  search: "",
  category: "all",
  type: "all",
  sortField: "date",
  sortDir: "desc",
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      transactions: mockTransactions,
      filters: DEFAULT_FILTERS,
      role: "admin",
      theme: "light",

      // Transaction mutations
      addTransaction: (t) =>
        set((state) => ({
          transactions: [{ ...t, id: crypto.randomUUID() }, ...state.transactions],
        })),
      updateTransaction: (id, patch) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...patch } : t
          ),
        })),
      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      // Filter updates
      setFilter: (patch) =>
        set((state) => ({ filters: { ...state.filters, ...patch } })),
      resetFilters: () => set({ filters: DEFAULT_FILTERS }),

      // UI preferences
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
      setRole: (role) => set({ role }),
    }),
    { name: "finance-dashboard" }
  )
);

// --- Pure helpers (testable without React) ---

export function filterTransactions(transactions: Transaction[], filters: Filters): Transaction[] {
  const searchTerm = filters.search.toLowerCase();

  // Skip filtering entirely when nothing is active
  if (!searchTerm && filters.category === "all" && filters.type === "all") {
    return transactions;
  }

  return transactions.filter((t) => {
    if (filters.category !== "all" && t.category !== filters.category) return false;
    if (filters.type !== "all" && t.type !== filters.type) return false;
    if (searchTerm && !t.description.toLowerCase().includes(searchTerm)) return false;
    return true;
  });
}

export function sortTransactions(transactions: Transaction[], field: SortField, dir: SortDir): Transaction[] {
  const mult = dir === "asc" ? 1 : -1;
  return [...transactions].sort((a, b) => {
    if (field === "date") return mult * (new Date(a.date).getTime() - new Date(b.date).getTime());
    return mult * (a.amount - b.amount);
  });
}

export function computeTotals(transactions: Transaction[]) {
  let income = 0;
  let expenses = 0;
  for (const t of transactions) {
    if (t.type === "income") income += t.amount;
    else expenses += t.amount;
  }
  return { totalIncome: income, totalExpenses: expenses, totalBalance: income - expenses };
}

// --- Derived-value hooks ---

/** Returns transactions after applying current search/category/type filters and sorting. */
export function useFilteredTransactions(): Transaction[] {
  const transactions = useStore((s) => s.transactions);
  const filters = useStore((s) => s.filters);

  return useMemo(
    () => sortTransactions(filterTransactions(transactions, filters), filters.sortField, filters.sortDir),
    [transactions, filters]
  );
}

/** Aggregated income/expenses/balance across all transactions. */
export function useTotals() {
  const transactions = useStore((s) => s.transactions);
  return useMemo(() => computeTotals(transactions), [transactions]);
}

/** Savings rate as percentage — how much of income is kept after expenses. */
export function useSavingsRate(): number {
  const { totalIncome, totalBalance } = useTotals();
  return totalIncome > 0 ? (totalBalance / totalIncome) * 100 : 0;
}

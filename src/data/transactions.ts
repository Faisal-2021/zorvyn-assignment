export type TransactionCategory =
  | "Food & Dining"
  | "Transportation"
  | "Shopping"
  | "Bills & Utilities"
  | "Entertainment"
  | "Salary"
  | "Freelance";

export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  date: string; // ISO date string (YYYY-MM-DD)
  description: string;
  category: TransactionCategory;
  type: TransactionType;
  amount: number;
}

export const CATEGORIES: TransactionCategory[] = [
  "Food & Dining",
  "Transportation",
  "Shopping",
  "Bills & Utilities",
  "Entertainment",
  "Salary",
  "Freelance",
];

export const EXPENSE_CATEGORIES = CATEGORIES.filter(
  (c) => c !== "Salary" && c !== "Freelance"
);

// Sample data spanning Oct 2025 – Mar 2026 across all categories
export const mockTransactions: Transaction[] = [
  { id: "1",  date: "2025-10-05", description: "Monthly Salary",         category: "Salary",           type: "income",  amount: 5200 },
  { id: "2",  date: "2025-10-07", description: "Grocery Store",          category: "Food & Dining",    type: "expense", amount: 87.50 },
  { id: "3",  date: "2025-10-09", description: "Electric Bill",          category: "Bills & Utilities", type: "expense", amount: 142.00 },
  { id: "4",  date: "2025-10-12", description: "Gas Station",            category: "Transportation",   type: "expense", amount: 55.30 },
  { id: "5",  date: "2025-10-15", description: "Online Shopping",        category: "Shopping",         type: "expense", amount: 199.99 },
  { id: "6",  date: "2025-10-18", description: "Movie Tickets",          category: "Entertainment",    type: "expense", amount: 32.00 },
  { id: "7",  date: "2025-10-20", description: "Freelance Project",      category: "Freelance",        type: "income",  amount: 1500 },
  { id: "8",  date: "2025-10-22", description: "Restaurant Dinner",      category: "Food & Dining",    type: "expense", amount: 64.80 },
  { id: "9",  date: "2025-10-25", description: "Internet Bill",          category: "Bills & Utilities", type: "expense", amount: 79.99 },
  { id: "10", date: "2025-11-05", description: "Monthly Salary",         category: "Salary",           type: "income",  amount: 5200 },
  { id: "11", date: "2025-11-08", description: "Grocery Store",          category: "Food & Dining",    type: "expense", amount: 112.30 },
  { id: "12", date: "2025-11-10", description: "Uber Rides",             category: "Transportation",   type: "expense", amount: 43.50 },
  { id: "13", date: "2025-11-13", description: "Clothing Store",         category: "Shopping",         type: "expense", amount: 250.00 },
  { id: "14", date: "2025-11-15", description: "Streaming Subscription", category: "Entertainment",    type: "expense", amount: 15.99 },
  { id: "15", date: "2025-11-18", description: "Electric Bill",          category: "Bills & Utilities", type: "expense", amount: 138.00 },
  { id: "16", date: "2025-11-20", description: "Freelance Design Work",  category: "Freelance",        type: "income",  amount: 800 },
  { id: "17", date: "2025-11-25", description: "Coffee Shops",           category: "Food & Dining",    type: "expense", amount: 45.60 },
  { id: "18", date: "2025-12-05", description: "Monthly Salary",         category: "Salary",           type: "income",  amount: 5200 },
  { id: "19", date: "2025-12-08", description: "Holiday Shopping",       category: "Shopping",         type: "expense", amount: 450.00 },
  { id: "20", date: "2025-12-10", description: "Gas Station",            category: "Transportation",   type: "expense", amount: 62.00 },
  { id: "21", date: "2025-12-12", description: "Restaurant",             category: "Food & Dining",    type: "expense", amount: 95.40 },
  { id: "22", date: "2025-12-15", description: "Concert Tickets",        category: "Entertainment",    type: "expense", amount: 120.00 },
  { id: "23", date: "2025-12-18", description: "Water Bill",             category: "Bills & Utilities", type: "expense", amount: 48.00 },
  { id: "24", date: "2025-12-22", description: "Freelance Consulting",   category: "Freelance",        type: "income",  amount: 2000 },
  { id: "25", date: "2026-01-05", description: "Monthly Salary",         category: "Salary",           type: "income",  amount: 5400 },
  { id: "26", date: "2026-01-08", description: "Grocery Store",          category: "Food & Dining",    type: "expense", amount: 98.70 },
  { id: "27", date: "2026-01-12", description: "Car Maintenance",        category: "Transportation",   type: "expense", amount: 320.00 },
  { id: "28", date: "2026-01-15", description: "Phone Bill",             category: "Bills & Utilities", type: "expense", amount: 85.00 },
  { id: "29", date: "2026-02-05", description: "Monthly Salary",         category: "Salary",           type: "income",  amount: 5400 },
  { id: "30", date: "2026-02-10", description: "Valentine Dinner",       category: "Food & Dining",    type: "expense", amount: 150.00 },
  { id: "31", date: "2026-02-14", description: "Gift Shopping",          category: "Shopping",         type: "expense", amount: 180.00 },
  { id: "32", date: "2026-03-05", description: "Monthly Salary",         category: "Salary",           type: "income",  amount: 5400 },
  { id: "33", date: "2026-03-10", description: "Grocery Store",          category: "Food & Dining",    type: "expense", amount: 105.20 },
  { id: "34", date: "2026-03-15", description: "Gaming Subscription",    category: "Entertainment",    type: "expense", amount: 14.99 },
  { id: "35", date: "2026-03-20", description: "Freelance Project",      category: "Freelance",        type: "income",  amount: 1800 },
];

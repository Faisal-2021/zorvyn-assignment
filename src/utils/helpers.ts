import { format } from "date-fns";
import type { Transaction } from "@/data/transactions";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return format(new Date(dateStr), "MMM dd, yyyy");
}

/** Triggers a CSV download of the given transactions. */
export function exportToCSV(transactions: Transaction[]): void {
  const header = "Date,Description,Category,Type,Amount\n";
  const rows = transactions
    .map((t) => `${t.date},"${t.description}",${t.category},${t.type},${t.amount}`)
    .join("\n");

  const blob = new Blob([header + rows], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "transactions.csv";
  link.click();

  URL.revokeObjectURL(url);
}

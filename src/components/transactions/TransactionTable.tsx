import { useState } from "react";
import { useStore, useFilteredTransactions } from "@/store/useStore";
import { formatCurrency, formatDate } from "@/utils/helpers";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, Trash2, Pencil, SearchX } from "lucide-react";
import { EditTransactionDialog } from "./EditTransactionDialog";
import type { SortField } from "@/store/useStore";
import type { Transaction, TransactionCategory } from "@/data/transactions";

const categoryColors: Record<TransactionCategory, { bg: string; text: string }> = {
  "Food & Dining":     { bg: "bg-orange-100 dark:bg-orange-900/30", text: "text-orange-700 dark:text-orange-300" },
  "Transportation":    { bg: "bg-blue-100 dark:bg-blue-900/30",     text: "text-blue-700 dark:text-blue-300" },
  "Shopping":          { bg: "bg-pink-100 dark:bg-pink-900/30",     text: "text-pink-700 dark:text-pink-300" },
  "Bills & Utilities": { bg: "bg-slate-100 dark:bg-slate-800/50",   text: "text-slate-700 dark:text-slate-300" },
  "Entertainment":     { bg: "bg-purple-100 dark:bg-purple-900/30", text: "text-purple-700 dark:text-purple-300" },
  "Salary":            { bg: "bg-emerald-100 dark:bg-emerald-900/30", text: "text-emerald-700 dark:text-emerald-300" },
  "Freelance":         { bg: "bg-teal-100 dark:bg-teal-900/30",     text: "text-teal-700 dark:text-teal-300" },
};

export function TransactionTable() {
  const role = useStore((s) => s.role);
  const filters = useStore((s) => s.filters);
  const setFilter = useStore((s) => s.setFilter);
  const deleteTransaction = useStore((s) => s.deleteTransaction);
  const filtered = useFilteredTransactions();
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const toggleSort = (field: SortField) => {
    if (filters.sortField === field) {
      setFilter({ sortDir: filters.sortDir === "asc" ? "desc" : "asc" });
    } else {
      setFilter({ sortField: field, sortDir: "desc" });
    }
  };

  const SortIndicator = ({ field }: { field: SortField }) => (
    <ArrowUpDown
      className={`ml-1.5 h-3 w-3 transition-colors ${
        filters.sortField === field ? "text-foreground" : "text-muted-foreground/50"
      }`}
    />
  );

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
        <div className="h-14 w-14 rounded-2xl bg-muted/80 flex items-center justify-center mb-5 shadow-sm">
          <SearchX className="h-6 w-6 text-muted-foreground" />
        </div>
        <p className="text-lg font-semibold tracking-tight">No transactions found</p>
        <p className="text-sm text-muted-foreground mt-1.5 max-w-[260px]">
          Try adjusting your search or filters to find what you're looking for.
        </p>
      </div>
    );
  }

  return (
    <>
    <div className="rounded-xl border border-border/50 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent bg-muted/30 border-b border-border/50">
            <TableHead className="py-3">
              <Button
                variant="ghost"
                size="sm"
                className="h-7 -ml-2 font-medium text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground"
                onClick={() => toggleSort("date")}
              >
                Date <SortIndicator field="date" />
              </Button>
            </TableHead>
            <TableHead className="py-3 text-[11px] uppercase tracking-widest font-medium text-muted-foreground">
              Description
            </TableHead>
            <TableHead className="hidden sm:table-cell py-3 text-[11px] uppercase tracking-widest font-medium text-muted-foreground">
              Category
            </TableHead>
            <TableHead className="hidden sm:table-cell py-3 text-[11px] uppercase tracking-widest font-medium text-muted-foreground">
              Type
            </TableHead>
            <TableHead className="py-3">
              <Button
                variant="ghost"
                size="sm"
                className="h-7 -ml-2 font-medium text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground"
                onClick={() => toggleSort("amount")}
              >
                Amount <SortIndicator field="amount" />
              </Button>
            </TableHead>
            {role === "admin" && <TableHead className="w-[80px]" />}
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((t) => {
            const catColor = categoryColors[t.category];
            return (
              <TableRow
                key={t.id}
                className="group transition-colors duration-150 hover:bg-muted/40 border-b border-border/30 last:border-0"
              >
                <TableCell className="py-3.5 text-muted-foreground text-sm whitespace-nowrap tabular-nums">
                  {formatDate(t.date)}
                </TableCell>
                <TableCell className="py-3.5 font-medium text-sm">
                  {t.description}
                </TableCell>
                <TableCell className="hidden sm:table-cell py-3.5">
                  <Badge
                    variant="outline"
                    className={`text-xs font-medium border-0 px-2.5 py-0.5 ${catColor.bg} ${catColor.text}`}
                  >
                    {t.category}
                  </Badge>
                </TableCell>
                <TableCell className="hidden sm:table-cell py-3.5">
                  <Badge
                    variant="outline"
                    className={`text-xs font-medium border-0 px-2.5 py-0.5 capitalize ${
                      t.type === "income"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300"
                    }`}
                  >
                    {t.type}
                  </Badge>
                </TableCell>
                <TableCell
                  className={`py-3.5 font-semibold text-sm tabular-nums ${
                    t.type === "income"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-500 dark:text-rose-400"
                  }`}
                >
                  {t.type === "income" ? "+" : "−"}{formatCurrency(t.amount)}
                </TableCell>
                {role === "admin" && (
                  <TableCell className="py-3.5">
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-foreground"
                        onClick={() => setEditingTransaction(t)}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                        onClick={() => deleteTransaction(t.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                )}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>

    {editingTransaction && (
      <EditTransactionDialog
        transaction={editingTransaction}
        open={!!editingTransaction}
        onOpenChange={(open) => { if (!open) setEditingTransaction(null); }}
      />
    )}
    </>
  );
}

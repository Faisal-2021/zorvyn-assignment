import { useStore, useFilteredTransactions } from "@/store/useStore";
import { exportToCSV } from "@/utils/helpers";
import { TransactionFilters } from "@/components/transactions/TransactionFilters";
import { TransactionTable } from "@/components/transactions/TransactionTable";
import { AddTransactionDialog } from "@/components/transactions/AddTransactionDialog";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const Transactions = () => {
  const role = useStore((s) => s.role);
  const filtered = useFilteredTransactions();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Transactions</h2>
          <p className="text-muted-foreground text-sm mt-1">
            <span className="tabular-nums font-medium text-foreground">{filtered.length}</span>
            {" "}transaction{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => exportToCSV(filtered)}>
            <Download className="h-4 w-4 mr-1" /> Export CSV
          </Button>
          {role === "admin" && <AddTransactionDialog />}
        </div>
      </div>

      <TransactionFilters />
      <TransactionTable />
    </div>
  );
};

export default Transactions;

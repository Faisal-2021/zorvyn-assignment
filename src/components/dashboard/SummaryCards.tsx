import { useTotals, useSavingsRate } from "@/store/useStore";
import { formatCurrency } from "@/utils/helpers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp, TrendingDown, PiggyBank } from "lucide-react";

export function SummaryCards() {
  const { totalBalance, totalIncome, totalExpenses } = useTotals();
  const savingsRate = useSavingsRate();

  const cards = [
    { title: "Total Balance", value: formatCurrency(totalBalance), icon: DollarSign, accent: "text-income" },
    { title: "Total Income", value: formatCurrency(totalIncome), icon: TrendingUp, accent: "text-income" },
    { title: "Total Expenses", value: formatCurrency(totalExpenses), icon: TrendingDown, accent: "text-expense" },
    { title: "Savings Rate", value: `${savingsRate.toFixed(1)}%`, icon: PiggyBank, accent: "text-warning" },
  ];

  return (
    <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c, i) => (
        <Card key={c.title} className="hover-lift cursor-default" style={{ animationDelay: `${i * 80}ms` }}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{c.title}</CardTitle>
            <div className={`p-2 rounded-lg bg-muted/50 ${c.accent}`}>
              <c.icon className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold tabular-nums tracking-tight">{c.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

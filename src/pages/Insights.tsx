import { useMemo } from "react";
import { useStore } from "@/store/useStore";
import { formatCurrency } from "@/utils/helpers";
import { format, parseISO, differenceInDays, subMonths } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { TrendingUp, TrendingDown, Award, DollarSign, BarChart3, Lightbulb, ArrowUp, ArrowDown } from "lucide-react";

const Insights = () => {
  const transactions = useStore((s) => s.transactions);

  const analysis = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === "expense");
    const incomes = transactions.filter((t) => t.type === "income");

    // Determine latest month from data
    const allDates = transactions.map((t) => new Date(t.date));
    const latestDate = allDates.length > 0 ? new Date(Math.max(...allDates.map(d => d.getTime()))) : new Date();
    const currentMonthKey = format(latestDate, "yyyy-MM");
    const prevMonthKey = format(subMonths(latestDate, 1), "yyyy-MM");

    // Current month vs previous month expenses
    const currentMonthExpenses = expenses.filter((t) => format(parseISO(t.date), "yyyy-MM") === currentMonthKey);
    const prevMonthExpenses = expenses.filter((t) => format(parseISO(t.date), "yyyy-MM") === prevMonthKey);

    const currentTotal = currentMonthExpenses.reduce((s, t) => s + t.amount, 0);
    const prevTotal = prevMonthExpenses.reduce((s, t) => s + t.amount, 0);
    const momChange = prevTotal > 0 ? ((currentTotal - prevTotal) / prevTotal) * 100 : 0;

    // Category totals (all time)
    const catMap = new Map<string, number>();
    expenses.forEach((t) => catMap.set(t.category, (catMap.get(t.category) || 0) + t.amount));
    const sortedCats = Array.from(catMap.entries()).sort((a, b) => b[1] - a[1]);

    // Per-category MoM comparison
    const currentCatMap = new Map<string, number>();
    const prevCatMap = new Map<string, number>();
    currentMonthExpenses.forEach((t) => currentCatMap.set(t.category, (currentCatMap.get(t.category) || 0) + t.amount));
    prevMonthExpenses.forEach((t) => prevCatMap.set(t.category, (prevCatMap.get(t.category) || 0) + t.amount));

    const categoryChanges = Array.from(new Set([...currentCatMap.keys(), ...prevCatMap.keys()])).map((cat) => {
      const curr = currentCatMap.get(cat) || 0;
      const prev = prevCatMap.get(cat) || 0;
      const pctChange = prev > 0 ? ((curr - prev) / prev) * 100 : curr > 0 ? 100 : 0;
      return { category: cat, current: curr, previous: prev, pctChange };
    }).sort((a, b) => Math.abs(b.pctChange) - Math.abs(a.pctChange));

    // Generate human-readable insights
    const smartInsights: { text: string; positive: boolean }[] = [];

    if (prevTotal > 0) {
      smartInsights.push({
        text: momChange > 0
          ? `Your spending is up ${Math.abs(momChange).toFixed(0)}% compared to last month`
          : `Your spending decreased by ${Math.abs(momChange).toFixed(0)}% compared to last month`,
        positive: momChange <= 0,
      });
    }

    // Top category change insight
    const biggestIncrease = categoryChanges.find((c) => c.pctChange > 0 && c.previous > 0);
    if (biggestIncrease) {
      smartInsights.push({
        text: `You spent ${Math.abs(biggestIncrease.pctChange).toFixed(0)}% more on ${biggestIncrease.category} compared to last month`,
        positive: false,
      });
    }

    const biggestDecrease = categoryChanges.find((c) => c.pctChange < 0 && c.previous > 0);
    if (biggestDecrease) {
      smartInsights.push({
        text: `You saved ${Math.abs(biggestDecrease.pctChange).toFixed(0)}% on ${biggestDecrease.category} compared to last month`,
        positive: true,
      });
    }

    // Top 2 contributors
    const top2 = sortedCats.slice(0, 2);
    const totalExpenseAll = expenses.reduce((s, t) => s + t.amount, 0);
    if (top2.length >= 2) {
      const pct1 = totalExpenseAll > 0 ? ((top2[0][1] / totalExpenseAll) * 100).toFixed(0) : "0";
      const pct2 = totalExpenseAll > 0 ? ((top2[1][1] / totalExpenseAll) * 100).toFixed(0) : "0";
      smartInsights.push({
        text: `${top2[0][0]} (${pct1}%) and ${top2[1][0]} (${pct2}%) make up your biggest expenses`,
        positive: false,
      });
    }

    // Average daily
    const dates = transactions.map((t) => new Date(t.date).getTime());
    const daySpan = dates.length > 1 ? differenceInDays(new Date(Math.max(...dates)), new Date(Math.min(...dates))) || 1 : 1;

    // Monthly comparison data
    const monthly = new Map<string, { income: number; expense: number }>();
    transactions.forEach((t) => {
      const key = format(parseISO(t.date), "MMM yy");
      const entry = monthly.get(key) || { income: 0, expense: 0 };
      if (t.type === "income") entry.income += t.amount;
      else entry.expense += t.amount;
      monthly.set(key, entry);
    });

    const incomeTotal = incomes.reduce((s, t) => s + t.amount, 0);

    return {
      highestCategory: sortedCats[0]?.[0] || "N/A",
      highestAmount: sortedCats[0]?.[1] || 0,
      avgDaily: totalExpenseAll / daySpan,
      topCategories: sortedCats.slice(0, 3),
      monthlyData: Array.from(monthly.entries()).map(([month, v]) => ({
        month,
        Income: Math.round(v.income),
        Expenses: Math.round(v.expense),
      })),
      incomeTotal,
      expenseTotal: totalExpenseAll,
      currentTotal,
      prevTotal,
      momChange,
      smartInsights,
      categoryChanges: categoryChanges.filter((c) => c.previous > 0 || c.current > 0).slice(0, 5),
      currentMonthLabel: format(latestDate, "MMM yyyy"),
      prevMonthLabel: format(subMonths(latestDate, 1), "MMM yyyy"),
    };
  }, [transactions]);

  const ratio = analysis.incomeTotal > 0 ? (analysis.expenseTotal / analysis.incomeTotal) * 100 : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Insights</h2>
        <p className="text-muted-foreground text-sm mt-1">Understand your spending patterns.</p>
      </div>

      {/* Summary stat cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* MoM Trend */}
        <Card className="hover-lift">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Trend</CardTitle>
            {analysis.momChange <= 0 ? (
              <div className="p-2 rounded-lg bg-income/10">
                <TrendingDown className="h-4 w-4 text-income" />
              </div>
            ) : (
              <div className="p-2 rounded-lg bg-expense/10">
                <TrendingUp className="h-4 w-4 text-expense" />
              </div>
            )}
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold tabular-nums tracking-tight">{formatCurrency(analysis.currentTotal)}</p>
            <div className="flex items-center gap-1.5 mt-1">
              {analysis.prevTotal > 0 ? (
                <>
                  <span className={`inline-flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded-full ${
                    analysis.momChange <= 0 ? "bg-income/10 text-income" : "bg-expense/10 text-expense"
                  }`}>
                    {analysis.momChange <= 0 ? <ArrowDown className="h-3 w-3" /> : <ArrowUp className="h-3 w-3" />}
                    {Math.abs(analysis.momChange).toFixed(1)}%
                  </span>
                  <span className="text-xs text-muted-foreground">vs {analysis.prevMonthLabel}</span>
                </>
              ) : (
                <span className="text-xs text-muted-foreground">No prior month data</span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Highest Spending</CardTitle>
            <div className="p-2 rounded-lg bg-warning/10">
              <Award className="h-4 w-4 text-warning" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold">{analysis.highestCategory}</p>
            <p className="text-sm text-muted-foreground tabular-nums">{formatCurrency(analysis.highestAmount)}</p>
          </CardContent>
        </Card>

        <Card className="hover-lift">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Expense / Income</CardTitle>
            <div className="p-2 rounded-lg bg-muted">
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold tabular-nums tracking-tight">{ratio.toFixed(1)}%</p>
            <div className="w-full bg-muted rounded-full h-2 mt-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${ratio > 90 ? "bg-expense" : ratio > 70 ? "bg-warning" : "bg-income"}`}
                style={{ width: `${Math.min(ratio, 100)}%` }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Smart Insights */}
      {analysis.smartInsights.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-warning" /> Smart Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analysis.smartInsights.map((insight, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-3 p-3 rounded-lg text-sm ${
                    insight.positive
                      ? "bg-income/5 border border-income/20"
                      : "bg-expense/5 border border-expense/20"
                  }`}
                >
                  {insight.positive ? (
                    <TrendingDown className="h-4 w-4 text-income mt-0.5 shrink-0" />
                  ) : (
                    <TrendingUp className="h-4 w-4 text-expense mt-0.5 shrink-0" />
                  )}
                  <span>{insight.text}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Category Changes Table */}
      {analysis.categoryChanges.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Category Changes</CardTitle>
            <p className="text-xs text-muted-foreground">{analysis.prevMonthLabel} → {analysis.currentMonthLabel}</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analysis.categoryChanges.map((c) => (
                <div key={c.category} className="flex items-center justify-between text-sm">
                  <span className="font-medium min-w-[120px]">{c.category}</span>
                  <div className="flex items-center gap-4 tabular-nums text-muted-foreground">
                    <span className="w-20 text-right">{formatCurrency(c.previous)}</span>
                    <span className="text-muted-foreground">→</span>
                    <span className="w-20 text-right">{formatCurrency(c.current)}</span>
                    <span className={`w-16 text-right font-medium ${
                      c.pctChange > 0 ? "text-expense" : c.pctChange < 0 ? "text-income" : ""
                    }`}>
                      {c.pctChange > 0 ? "+" : ""}{c.pctChange.toFixed(0)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Monthly Bar Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">Monthly Income vs Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analysis.monthlyData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                    fontSize: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
                />
                <Legend />
                <Bar dataKey="Income" fill="hsl(160, 60%, 45%)" radius={[6, 6, 0, 0]} animationDuration={800} />
                <Bar dataKey="Expenses" fill="hsl(0, 72%, 51%)" radius={[6, 6, 0, 0]} animationDuration={800} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Top Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <DollarSign className="h-4 w-4" /> Top Expense Categories
          </CardTitle>
        </CardHeader>
        <CardContent>
          {analysis.topCategories.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No expense data</p>
          ) : (
            <div className="space-y-4">
              {analysis.topCategories.map(([cat, amt], i) => {
                const pct = analysis.highestAmount > 0 ? (amt / analysis.highestAmount) * 100 : 0;
                return (
                  <div key={cat} className="space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">#{i + 1} {cat}</span>
                      <span className="text-muted-foreground tabular-nums">{formatCurrency(amt)}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Insights;

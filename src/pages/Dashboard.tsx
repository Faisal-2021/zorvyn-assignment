import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { BalanceTrend } from "@/components/dashboard/BalanceTrend";
import { SpendingBreakdown } from "@/components/dashboard/SpendingBreakdown";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground text-sm mt-1">Your financial overview at a glance.</p>
      </div>
      <SummaryCards />
      <div className="grid gap-6 lg:grid-cols-2">
        <BalanceTrend />
        <SpendingBreakdown />
      </div>
      <RecentTransactions />
    </div>
  );
};

export default Dashboard;

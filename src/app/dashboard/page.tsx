import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { DashboardChart } from "@/components/dashboard-chart";
import { getCurrentUser, getDashboardData } from "@/lib/data";
import { toCurrency } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const data = await getDashboardData();
  if (!data) return null;

  const topExpenseByCategory = data.transactions
    .filter((t) => t.type === "expense")
    .reduce<Record<string, number>>((acc, t: any) => {
      const name = t.categories?.name ?? "Uncategorized";
      acc[name] = (acc[name] ?? 0) + Number(t.amount);
      return acc;
    }, {});

  const nearLimitCategories = data.categories
    .filter((c) => c.type === "expense" && c.monthly_limit)
    .map((c) => {
      const spent = data.transactions
        .filter((t: any) => t.category_id === c.id && t.type === "expense")
        .reduce((s, t) => s + Number(t.amount), 0);
      const ratio = c.monthly_limit ? spent / Number(c.monthly_limit) : 0;
      return { ...c, spent, ratio };
    })
    .filter((c) => c.ratio >= 0.8);

  return (
    <AppShell>
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card><p className="text-sm text-slate-500">Current Balance</p><p className="text-2xl font-semibold">{toCurrency(data.runningBalance)}</p></Card>
          <Card><p className="text-sm text-slate-500">Income (Month)</p><p className="text-2xl font-semibold text-green-600">{toCurrency(data.totalIncome)}</p></Card>
          <Card><p className="text-sm text-slate-500">Expenses (Month)</p><p className="text-2xl font-semibold text-red-600">{toCurrency(data.totalExpense)}</p></Card>
          <Card><p className="text-sm text-slate-500">Remaining Budget</p><p className="text-2xl font-semibold">{toCurrency(data.totalIncome - data.totalExpense)}</p></Card>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card><h3 className="mb-3 font-semibold">Income vs Expense</h3><DashboardChart income={data.totalIncome} expense={data.totalExpense} /></Card>
          <Card>
            <h3 className="mb-3 font-semibold">Category Limit Alerts</h3>
            {nearLimitCategories.length === 0 ? <p className="text-sm text-slate-500">No categories near monthly limit.</p> : (
              <ul className="space-y-2 text-sm">
                {nearLimitCategories.map((item) => (
                  <li key={item.id} className={`rounded-lg p-2 ${item.ratio > 1 ? "bg-red-50 text-red-700" : "bg-orange-50 text-orange-700"}`}>
                    {item.name}: {toCurrency(item.spent)} / {toCurrency(Number(item.monthly_limit))}
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <h3 className="mb-3 font-semibold">Top Expense Categories</h3>
            <ul className="space-y-2 text-sm">
              {Object.entries(topExpenseByCategory).slice(0, 5).map(([name, value]) => <li key={name} className="flex justify-between"><span>{name}</span><span>{toCurrency(value)}</span></li>)}
            </ul>
          </Card>
          <Card>
            <h3 className="mb-3 font-semibold">Recent Transactions</h3>
            <ul className="space-y-2 text-sm">
              {data.transactions.slice(0, 7).map((t: any) => (
                <li key={t.id} className="flex justify-between"><span>{t.categories?.name ?? "Uncategorized"}</span><span className={t.type === "income" ? "text-green-600" : "text-red-600"}>{toCurrency(Number(t.amount))}</span></li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

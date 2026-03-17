import { startOfMonth, endOfMonth, format } from "date-fns";
import { createClient } from "@/lib/supabase/server";

export async function getCurrentUser() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return data.user;
}

export async function getDashboardData() {
  const supabase = await createClient();
  const user = await getCurrentUser();
  if (!user) return null;

  const now = new Date();
  const monthStart = format(startOfMonth(now), "yyyy-MM-dd");
  const monthEnd = format(endOfMonth(now), "yyyy-MM-dd");

  const [{ data: tx }, { data: categories }, { data: accounts }] = await Promise.all([
    supabase
      .from("transactions")
      .select("*, categories(name), accounts(name)")
      .gte("transaction_date", monthStart)
      .lte("transaction_date", monthEnd)
      .order("transaction_date", { ascending: false }),
    supabase.from("categories").select("*").eq("is_active", true),
    supabase.from("accounts").select("*")
  ]);

  const transactions = tx ?? [];
  const totalIncome = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + Number(t.amount), 0);
  const totalExpense = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + Number(t.amount), 0);

  const accountBalance = (accounts ?? []).reduce((sum, a) => sum + Number(a.initial_balance), 0);
  const runningBalance = accountBalance + totalIncome - totalExpense;

  return { transactions, categories: categories ?? [], accounts: accounts ?? [], totalIncome, totalExpense, runningBalance };
}

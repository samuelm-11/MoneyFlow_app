import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { TransactionManager } from "@/components/forms/transaction-manager";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/data";

export default async function TransactionsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const supabase = await createClient();
  const [{ data: transactions }, { data: categories }, { data: accounts }] = await Promise.all([
    supabase.from("transactions").select("*, categories(name)").order("transaction_date", { ascending: false }),
    supabase.from("categories").select("*").eq("is_active", true),
    supabase.from("accounts").select("*")
  ]);

  return <AppShell><TransactionManager transactions={transactions ?? []} categories={categories ?? []} accounts={accounts ?? []} /></AppShell>;
}

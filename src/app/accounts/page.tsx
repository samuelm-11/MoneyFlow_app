import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { AccountManager } from "@/components/forms/account-manager";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/data";

export default async function AccountsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const supabase = await createClient();
  const { data } = await supabase.from("accounts").select("*").order("created_at", { ascending: false });

  return <AppShell><AccountManager accounts={data ?? []} /></AppShell>;
}

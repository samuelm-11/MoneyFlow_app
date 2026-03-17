import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { CategoryManager } from "@/components/forms/category-manager";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/data";

export default async function CategoriesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const supabase = await createClient();
  const { data } = await supabase.from("categories").select("*").order("created_at", { ascending: false });

  return <AppShell><CategoryManager categories={data ?? []} /></AppShell>;
}

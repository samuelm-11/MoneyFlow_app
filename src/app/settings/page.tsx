import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/data";

export default async function SettingsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <AppShell>
      <div className="space-y-4">
        <Card>
          <h2 className="text-lg font-semibold">Settings</h2>
          <p className="mt-2 text-sm text-slate-600">Use Categories and Accounts pages to manage finance structure. More preferences can be added here later.</p>
        </Card>
      </div>
    </AppShell>
  );
}

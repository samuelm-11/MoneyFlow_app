"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { accountSchema, type AccountFormData } from "@/lib/validators";
import { createClient } from "@/lib/supabase/client";

export function AccountManager({ accounts }: { accounts: any[] }) {
  const [items, setItems] = useState(accounts);
  const form = useForm<AccountFormData>({ resolver: zodResolver(accountSchema), defaultValues: { initial_balance: 0 } });

  const submit = async (values: AccountFormData) => {
    const supabase = createClient();
    const { data } = await supabase.auth.getUser();
    if (!data.user) return;
    const payload = { ...values, user_id: data.user.id };

    if (values.id) await supabase.from("accounts").update(payload).eq("id", values.id);
    else await supabase.from("accounts").insert(payload);

    const { data: fresh } = await supabase.from("accounts").select("*").order("created_at", { ascending: false });
    setItems(fresh ?? []);
    form.reset({ initial_balance: 0 });
  };

  const remove = async (id: string) => {
    const supabase = createClient();
    await supabase.from("accounts").delete().eq("id", id);
    setItems((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <div className="space-y-4">
      <form onSubmit={form.handleSubmit(submit)} className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-3">
        <input placeholder="Account name" {...form.register("name")} />
        <input placeholder="Type (cash, bank...)" {...form.register("type")} />
        <input type="number" step="0.01" placeholder="Initial balance" {...form.register("initial_balance")} />
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-white">Save account</button>
      </form>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <h3 className="mb-3 font-semibold">Your accounts</h3>
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id} className="flex justify-between rounded-lg border border-slate-100 p-2 text-sm">
              <span>{item.name} ({item.type}) · Initial {Number(item.initial_balance).toFixed(2)}</span>
              <div className="space-x-2"><button className="rounded bg-slate-100 px-2 py-1" onClick={() => form.reset(item)}>Edit</button><button className="rounded bg-red-100 px-2 py-1 text-red-700" onClick={() => remove(item.id)}>Delete</button></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

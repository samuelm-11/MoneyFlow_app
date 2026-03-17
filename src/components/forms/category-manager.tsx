"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { categorySchema, type CategoryFormData } from "@/lib/validators";
import { createClient } from "@/lib/supabase/client";

export function CategoryManager({ categories }: { categories: any[] }) {
  const [items, setItems] = useState(categories);
  const form = useForm<CategoryFormData>({ resolver: zodResolver(categorySchema), defaultValues: { type: "expense", is_active: true } });

  const submit = async (values: CategoryFormData) => {
    const supabase = createClient();
    const { data } = await supabase.auth.getUser();
    if (!data.user) return;
    const payload = {
      ...values,
      user_id: data.user.id,
      monthly_limit: values.monthly_limit === "" ? null : values.monthly_limit
    };

    if (values.id) await supabase.from("categories").update(payload).eq("id", values.id);
    else await supabase.from("categories").insert(payload);

    const { data: fresh } = await supabase.from("categories").select("*").order("created_at", { ascending: false });
    setItems(fresh ?? []);
    form.reset({ type: "expense", is_active: true });
  };

  const remove = async (id: string) => {
    const supabase = createClient();
    await supabase.from("categories").delete().eq("id", id);
    setItems((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <div className="space-y-4">
      <form onSubmit={form.handleSubmit(submit)} className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-3">
        <input placeholder="Category name" {...form.register("name")} />
        <select {...form.register("type")}><option value="expense">Expense</option><option value="income">Income</option></select>
        <input type="number" step="0.01" placeholder="Monthly limit (optional)" {...form.register("monthly_limit")} />
        <input placeholder="Icon (optional)" {...form.register("icon")} />
        <label className="flex items-center gap-2"><input type="checkbox" {...form.register("is_active")} /> Active</label>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-white">Save category</button>
      </form>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <h3 className="mb-3 font-semibold">Your categories</h3>
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id} className="flex justify-between rounded-lg border border-slate-100 p-2 text-sm">
              <span>{item.name} ({item.type}) {item.monthly_limit ? `· Limit ${item.monthly_limit}` : ""}</span>
              <div className="space-x-2"><button className="rounded bg-slate-100 px-2 py-1" onClick={() => form.reset(item)}>Edit</button><button className="rounded bg-red-100 px-2 py-1 text-red-700" onClick={() => remove(item.id)}>Delete</button></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

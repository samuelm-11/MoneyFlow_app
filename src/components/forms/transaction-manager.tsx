"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createClient } from "@/lib/supabase/client";
import { transactionSchema, type TransactionFormData } from "@/lib/validators";

export function TransactionManager({ transactions, categories, accounts }: { transactions: any[]; categories: any[]; accounts: any[] }) {
  const [items, setItems] = useState(transactions);
  const [filterType, setFilterType] = useState("all");
  const [filterMonth, setFilterMonth] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const form = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: { type: "expense", amount: 0, transaction_date: new Date().toISOString().slice(0, 10) }
  });

  const onSubmit = async (values: TransactionFormData) => {
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) return;
    const payload = { ...values, user_id: userData.user.id };

    if (values.id) {
      await supabase.from("transactions").update(payload).eq("id", values.id);
    } else {
      await supabase.from("transactions").insert(payload);
    }

    const { data } = await supabase.from("transactions").select("*, categories(name)").order("transaction_date", { ascending: false });
    setItems(data ?? []);
    form.reset({ type: "expense", amount: 0, transaction_date: new Date().toISOString().slice(0, 10) });
  };

  const deleteTransaction = async (id: string) => {
    const supabase = createClient();
    await supabase.from("transactions").delete().eq("id", id);
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const filtered = useMemo(() => items.filter((item) => {
    if (filterType !== "all" && item.type !== filterType) return false;
    if (filterCategory !== "all" && item.category_id !== filterCategory) return false;
    if (filterMonth && !item.transaction_date.startsWith(filterMonth)) return false;
    return true;
  }), [items, filterType, filterCategory, filterMonth]);

  return (
    <div className="space-y-4">
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-3">
        <select {...form.register("type")}><option value="income">Income</option><option value="expense">Expense</option></select>
        <input type="number" step="0.01" {...form.register("amount")} placeholder="Amount" />
        <input type="date" {...form.register("transaction_date")} />
        <select {...form.register("category_id")}><option value="">Select category</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        <select {...form.register("account_id")}><option value="">Select account</option>{accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select>
        <input {...form.register("source_or_destination")} placeholder="Source / destination" />
        <input className="md:col-span-2" {...form.register("description")} placeholder="Description" />
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-white" type="submit">Save transaction</button>
      </form>

      <div className="grid gap-2 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-3">
        <input type="month" value={filterMonth} onChange={(e) => setFilterMonth(e.target.value)} />
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}><option value="all">All types</option><option value="income">Income</option><option value="expense">Expense</option></select>
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}><option value="all">All categories</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <h3 className="mb-3 font-semibold">Transactions</h3>
        {filtered.length === 0 ? <p className="text-sm text-slate-500">No transactions found.</p> : (
          <ul className="space-y-2">
            {filtered.map((item) => (
              <li key={item.id} className="flex items-center justify-between rounded-lg border border-slate-100 p-2 text-sm">
                <div>
                  <p className="font-medium">{item.categories?.name ?? "Uncategorized"} · {item.transaction_date}</p>
                  <p className="text-slate-500">{item.description ?? "No description"}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={item.type === "income" ? "text-green-600" : "text-red-600"}>{Number(item.amount).toFixed(2)}</span>
                  <button onClick={() => form.reset(item)} className="rounded bg-slate-100 px-2 py-1">Edit</button>
                  <button onClick={() => deleteTransaction(item.id)} className="rounded bg-red-100 px-2 py-1 text-red-700">Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

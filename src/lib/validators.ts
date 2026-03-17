import { z } from "zod";

export const transactionSchema = z.object({
  id: z.string().optional(),
  type: z.enum(["income", "expense"]),
  amount: z.coerce.number().min(0),
  category_id: z.string().min(1),
  account_id: z.string().min(1),
  transaction_date: z.string().min(1),
  description: z.string().max(250).optional(),
  source_or_destination: z.string().max(120).optional()
});

export const categorySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1).max(50),
  type: z.enum(["income", "expense"]),
  monthly_limit: z.union([z.coerce.number().min(0), z.literal("")]).optional(),
  icon: z.string().max(50).optional(),
  is_active: z.boolean().default(true)
});

export const accountSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1).max(50),
  type: z.string().min(1).max(30),
  initial_balance: z.coerce.number().min(0)
});

export type TransactionFormData = z.infer<typeof transactionSchema>;
export type CategoryFormData = z.infer<typeof categorySchema>;
export type AccountFormData = z.infer<typeof accountSchema>;

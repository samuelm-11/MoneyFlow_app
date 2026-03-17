# MoneyFlow MVP

MoneyFlow is a production-minded MVP personal finance tracker built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and **Supabase**.

## Features
- Auth: sign up, sign in, sign out, protected routes
- Dashboard with balance, monthly totals, alerts, recent transactions, and chart
- Transactions CRUD + filters by month, type, category
- Categories CRUD (income/expense, monthly limits, active state)
- Accounts CRUD (cash/bank/savings etc.)
- Settings page scaffold
- Supabase SQL schema + Row Level Security policies + seed script

## Tech Stack
- Next.js 14+
- TypeScript (strict)
- Tailwind CSS
- Supabase (Auth + Postgres + RLS)
- Recharts
- React Hook Form + Zod

## Local setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env file:
   ```bash
   cp .env.example .env.local
   ```
3. Fill in `.env.local` with your Supabase project values.
4. In Supabase SQL editor, run migration:
   - `supabase/migrations/20260317160000_init_moneyflow.sql`
5. (Optional) seed demo accounts/categories:
   - `supabase/seed/seed.sql` and replace `:user_id` with your auth user UUID.
6. Start app:
   ```bash
   npm run dev
   ```

## Routes
- `/login`
- `/signup`
- `/dashboard`
- `/transactions`
- `/categories`
- `/accounts`
- `/settings`

## Manual Supabase configuration still required
- Create Supabase project
- Set URL/Anon key in env
- Run migration + optional seed
- (Optional) adjust email auth confirmation behavior for local testing

## Deployment (Vercel)
- Import project in Vercel
- Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Deploy

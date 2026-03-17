import { AuthForm } from "@/components/forms/auth-form";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-1 text-2xl font-semibold">Create account</h2>
        <p className="mb-4 text-sm text-slate-600">Start tracking your money with MoneyFlow.</p>
        <AuthForm mode="signup" />
      </div>
    </div>
  );
}

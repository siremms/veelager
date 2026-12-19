"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { setAuth } from "@/lib/auth";
import { BrandButton } from "@/components/BrandButton";
import { Logo } from "@/components/Logo";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (form.password.length < 8) return setError("Password must be at least 8 characters");
    setLoading(true);
    try {
      const res = await api<{ token: string; user: any }>("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setAuth(res.token, res.user);
      router.replace("/dashboard");
    } catch (e: any) {
      setError(e.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-brand-bg flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-6">
          <Logo size="md" />
        </div>

        <h1 className="font-display text-2xl font-semibold text-brand-primary text-center">Create your account</h1>
        <p className="text-sm text-brand-muted text-center mt-1">Shared living, smarter.</p>

        <form onSubmit={submit} className="mt-6 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <input required value={form.firstName} onChange={(e) => update("firstName", e.target.value)}
              placeholder="First name" className="px-4 py-3 rounded-xl border border-brand-border bg-white focus:outline-none focus:border-brand-secondary" />
            <input required value={form.lastName} onChange={(e) => update("lastName", e.target.value)}
              placeholder="Last name" className="px-4 py-3 rounded-xl border border-brand-border bg-white focus:outline-none focus:border-brand-secondary" />
          </div>
          <input type="email" required value={form.email} onChange={(e) => update("email", e.target.value)}
            placeholder="Email" className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white focus:outline-none focus:border-brand-secondary" />
          <input value={form.phone} onChange={(e) => update("phone", e.target.value)}
            placeholder="Phone (optional)" className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white focus:outline-none focus:border-brand-secondary" />
          <input type="password" required value={form.password} onChange={(e) => update("password", e.target.value)}
            placeholder="Password (min 8)" className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white focus:outline-none focus:border-brand-secondary" />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <BrandButton type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? "Creating..." : "Create account"}
          </BrandButton>
        </form>

        <p className="mt-6 text-sm text-brand-muted text-center">
          Already have an account? <Link href="/login" className="text-brand-secondary font-medium">Sign in</Link>
        </p>
      </div>
    </main>
  );
}
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { setAuth } from "@/lib/auth";
import { BrandButton } from "@/components/BrandButton";
import { Logo } from "@/components/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api<{ token: string; user: any }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setAuth(res.token, res.user);
      router.replace("/dashboard");
    } catch (e: any) {
      setError(e.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-brand-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-8">
          <Logo size="md" />
        </div>

        <h1 className="font-display text-2xl font-semibold text-brand-primary text-center">Welcome back</h1>
        <p className="text-sm text-brand-muted text-center mt-1">Sign in to continue</p>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <input
            type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="Email" autoComplete="email"
            className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white focus:outline-none focus:border-brand-secondary"
          />
          <input
            type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
            placeholder="Password" autoComplete="current-password"
            className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white focus:outline-none focus:border-brand-secondary"
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <BrandButton type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </BrandButton>
        </form>

        <p className="mt-6 text-sm text-brand-muted text-center">
          New here? <Link href="/register" className="text-brand-secondary font-medium">Create an account</Link>
        </p>
      </div>
    </main>
  );
}
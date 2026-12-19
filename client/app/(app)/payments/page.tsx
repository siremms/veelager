"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { TopBar } from "@/components/TopBar";
import { StatusBadge } from "@/components/StatusBadge";
import { BrandButton } from "@/components/BrandButton";
import { Wallet, Plus } from "lucide-react";

const naira = (n: number) => `₦${n.toLocaleString()}`;

export default function PaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  async function load() {
    setLoading(true);
    try { setPayments(await api("/api/payments/mine")); }
    catch { setPayments([]); }
    finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  async function pay(type: "DEPOSIT" | "RENT" = "DEPOSIT", amount = 150000) {
    setBusy(true);
    try {
      const res = await api<{ authorizationUrl?: string; dev?: boolean }>("/api/payments/initiate", {
        method: "POST",
        body: JSON.stringify({ type, amount }),
      });
      if (res.authorizationUrl) {
        window.location.href = res.authorizationUrl; // Go to Paystack
      } else {
        await load(); // Dev mode auto-succeeded, refresh list
      }
    } catch (e: any) {
      alert(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <TopBar title="Payments" />
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-brand-primary">Payment history</h2>
          <BrandButton size="sm" onClick={() => pay()} disabled={busy}>
            <Plus size={16} /> {busy ? "Processing..." : "Pay deposit"}
          </BrandButton>
        </div>

        {loading ? (
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-16 rounded-2xl bg-brand-surface animate-pulse" />
            ))}
          </div>
        ) : payments.length === 0 ? (
          <div className="rounded-2xl bg-brand-surface p-8 text-center">
            <Wallet size={40} className="text-brand-border mx-auto" />
            <p className="mt-3 text-brand-muted text-sm">No payments yet.</p>
            <p className="text-brand-muted text-xs mt-1">
              Tap "Pay deposit" to create one (dev mode auto-succeeds).
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {payments.map((p) => (
              <div key={p.id} className="rounded-2xl bg-white border border-brand-border p-4 flex items-center justify-between">
                <div className="min-w-0">
                  <div className="font-medium text-brand-primary text-sm">
                    {p.type.replace("_", " ").toLowerCase()}
                  </div>
                  <div className="text-xs text-brand-muted mt-1">
                    {new Date(p.createdAt).toLocaleString()}
                  </div>
                  <div className="text-xs text-brand-muted font-mono mt-1 truncate">{p.reference}</div>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <div className="font-display text-lg font-semibold text-brand-primary">
                    {naira(p.amount)}
                  </div>
                  <div className="mt-1"><StatusBadge status={p.status} /></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
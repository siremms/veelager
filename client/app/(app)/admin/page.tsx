"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { getUser } from "@/lib/auth";
import { TopBar } from "@/components/TopBar";
import { StatusBadge } from "@/components/StatusBadge";
import { BrandButton } from "@/components/BrandButton";
import { Check, X } from "lucide-react";

export default function AdminPage() {
  const me = getUser();
  const [apps, setApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);

  const isStaff = me?.role === "ADMIN" || me?.role === "STAFF";

  async function load() {
    setLoading(true);
    try {
      const data = await api("/api/applications/admin/queue");
      setApps(data);
    } catch { setApps([]); }
    finally { setLoading(false); }
  }

  useEffect(() => { if (isStaff) load(); else setLoading(false); }, [isStaff]);

  async function review(id: string, status: "APPROVED" | "REJECTED" | "WAITLISTED") {
    setBusy(id);
    try {
      await api(`/api/applications/${id}/review`, {
        method: "PATCH",
        body: JSON.stringify({ status, reviewNote: `Marked ${status.toLowerCase()} by admin` }),
      });
      await load();
    } catch (e: any) { alert(e.message); }
    finally { setBusy(null); }
  }

  if (!isStaff) {
    return (
      <div>
        <TopBar title="Admin" />
        <div className="max-w-2xl mx-auto px-4 py-16 text-center text-brand-muted">
          You don't have access to this page.
        </div>
      </div>
    );
  }

  return (
    <div>
      <TopBar title="Applications queue" />
      <div className="max-w-2xl mx-auto px-4 py-6">
        {loading ? (
          <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-24 rounded-2xl bg-brand-surface animate-pulse" />)}</div>
        ) : apps.length === 0 ? (
          <div className="rounded-2xl bg-brand-surface p-8 text-center text-brand-muted text-sm">No applications yet.</div>
        ) : (
          <div className="space-y-3">
            {apps.map((a) => (
              <div key={a.id} className="rounded-2xl bg-white border border-brand-border p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-medium text-brand-primary text-sm truncate">
                      {a.user?.firstName} {a.user?.lastName} · <span className="text-brand-muted font-normal">{a.user?.email}</span>
                    </div>
                    <div className="text-sm text-brand-primary mt-1">
                      {a.room?.unit?.property?.name} · {a.room?.label}
                    </div>
                    <div className="text-xs text-brand-muted mt-1">
                      Applied {new Date(a.createdAt).toLocaleDateString()}
                      {a.formData?.note && <> · "{a.formData.note}"</>}
                    </div>
                  </div>
                  <StatusBadge status={a.status} />
                </div>

                {a.status !== "APPROVED" && a.status !== "REJECTED" && (
                  <div className="mt-3 flex gap-2">
                    <BrandButton size="sm" onClick={() => review(a.id, "APPROVED")} disabled={busy === a.id}>
                      <Check size={16} /> Approve
                    </BrandButton>
                    <BrandButton size="sm" variant="outline" onClick={() => review(a.id, "REJECTED")} disabled={busy === a.id}>
                      <X size={16} /> Reject
                    </BrandButton>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
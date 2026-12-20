"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { getUser } from "@/lib/auth";
import { TopBar } from "@/components/TopBar";
import { StatusBadge } from "@/components/StatusBadge";
import { BrandButton } from "@/components/BrandButton";
import { Check, X, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";

export default function AdminPage() {
  const me = getUser();
  const [apps, setApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const isStaff = me?.role === "ADMIN" || me?.role === "STAFF";

  async function load() {
    setLoading(true);
    try { setApps(await api("/api/applications/admin/queue")); }
    catch { setApps([]); }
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
              <div key={a.id} className="rounded-2xl bg-white border border-brand-border overflow-hidden">
                <button
                  onClick={() => setExpanded(expanded === a.id ? null : a.id)}
                  className="w-full p-4 flex items-start justify-between gap-3 text-left hover:bg-brand-surface transition-colors"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-brand-primary text-sm truncate">
                      {a.fullName || `${a.user?.firstName} ${a.user?.lastName}`} · <span className="text-brand-muted font-normal">{a.phone || a.user?.email}</span>
                    </div>
                    <div className="text-sm text-brand-primary mt-1">
                      {a.room?.unit?.property?.name} · {a.room?.label}
                    </div>
                    <div className="text-xs text-brand-muted mt-1">
                      Applied {new Date(a.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <StatusBadge status={a.status} />
                    {expanded === a.id ? <ChevronUp size={16} className="text-brand-muted" /> : <ChevronDown size={16} className="text-brand-muted" />}
                  </div>
                </button>

                {expanded === a.id && (
                  <div className="px-4 pb-4 border-t border-brand-border space-y-2 text-sm">
                    <Row label="Phone" value={a.phone} />
                    <Row label="Email" value={a.user?.email} />
                    <Row label="Date of birth" value={a.dateOfBirth ? new Date(a.dateOfBirth).toLocaleDateString() : "—"} />
                    <Row label="Gender" value={a.gender} />
                    <Row label="Occupation" value={a.occupation} />
                    <Row label="Employer / School" value={a.employerOrSchool} />
                    <Row label="Move-in date" value={a.moveInDate ? new Date(a.moveInDate).toLocaleDateString() : "—"} />
                    <Row label="Stay duration" value={a.stayDuration} />
                    <Row label="Payment plan" value={a.paymentPlan?.replace("_", " ").toLowerCase()} />
                    <Row label="ID type" value={a.idType} />
                    <Row label="ID number" value={a.idNumber} />
                    {a.idDocumentUrl && (
                      <div className="flex items-center gap-2 pt-1">
                        <span className="text-xs text-brand-muted w-32 shrink-0">ID document</span>
                        <a href={a.idDocumentUrl} target="_blank" rel="noreferrer"
                          className="inline-flex items-center gap-1 text-brand-secondary text-xs font-medium">
                          View <ExternalLink size={12} />
                        </a>
                      </div>
                    )}
                    <Row label="Emergency" value={a.emergencyName ? `${a.emergencyName} · ${a.emergencyPhone || ""}` : "—"} />
                    {a.note && <Row label="Note" value={a.note} />}

                    {a.status !== "APPROVED" && a.status !== "REJECTED" && (
                      <div className="flex gap-2 pt-3">
                        <BrandButton size="sm" onClick={() => review(a.id, "APPROVED")} disabled={busy === a.id}>
                          <Check size={16} /> Approve
                        </BrandButton>
                        <BrandButton size="sm" variant="outline" onClick={() => review(a.id, "REJECTED")} disabled={busy === a.id}>
                          <X size={16} /> Reject
                        </BrandButton>
                      </div>
                    )}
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

function Row({ label, value }: { label: string; value: any }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-2">
      <span className="text-xs text-brand-muted w-32 shrink-0">{label}</span>
      <span className="text-sm text-brand-primary break-words">{String(value)}</span>
    </div>
  );
}
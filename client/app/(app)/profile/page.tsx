"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { TopBar } from "@/components/TopBar";
import { BrandButton } from "@/components/BrandButton";
import { getUser } from "@/lib/auth";

const TRIBES = [
  { value: "HUSTLER", label: "Hustler", emoji: "💼", desc: "Young professional" },
  { value: "CORPER", label: "Corper", emoji: "🎖️", desc: "NYSC member" },
  { value: "FOUNDER", label: "Founder", emoji: "🚀", desc: "Building a business" },
  { value: "SCHOLAR", label: "Scholar", emoji: "📚", desc: "Student or researcher" },
  { value: "CREATOR", label: "Creator", emoji: "🎨", desc: "Designer, dev, artist" },
  { value: "EXPLORER", label: "Explorer", emoji: "🧭", desc: "Finding my way" },
];

export default function ProfilePage() {
  const user = getUser();
  const [profile, setProfile] = useState<any>(null);
  const [form, setForm] = useState<any>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api("/api/auth/me").then((me) => {
      setProfile(me);
      setForm({
        firstName: me.firstName,
        lastName: me.lastName,
        phone: me.phone || "",
        occupation: me.profile?.occupation || "",
        bio: me.profile?.bio || "",
        tribe: me.profile?.tribe || "",
      });
    }).catch(() => {});
  }, []);

  async function save() {
    setSaving(true);
    setSaved(false);
    try {
      await api("/api/users/profile", {
        method: "PATCH",
        body: JSON.stringify(form),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e: any) { alert(e.message); }
    finally { setSaving(false); }
  }

  if (!profile) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-secondary border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <TopBar title="Profile" />
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div className="rounded-2xl bg-brand-primary text-white p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-brand-highlight text-brand-primary flex items-center justify-center font-display text-2xl font-bold">
              {profile.firstName?.[0]}{profile.lastName?.[0]}
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-xl font-semibold truncate">{profile.firstName} {profile.lastName}</h2>
              <p className="text-sm text-white/70 truncate">{profile.email}</p>
              {form.tribe && (
                <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-white/20 text-xs font-medium">
                  {TRIBES.find((t) => t.value === form.tribe)?.emoji} {TRIBES.find((t) => t.value === form.tribe)?.label}
                </span>
              )}
            </div>
          </div>
        </div>

        <section>
          <h3 className="font-display text-lg font-semibold text-brand-primary mb-3">Your tribe</h3>
          <p className="text-sm text-brand-muted mb-3">Pick the community that fits you best. We'll match you with people like you.</p>
          <div className="grid grid-cols-2 gap-2">
            {TRIBES.map((t) => (
              <button
                key={t.value}
                onClick={() => setForm({ ...form, tribe: t.value })}
                className={`text-left rounded-xl border p-3 transition-colors ${
                  form.tribe === t.value
                    ? "border-brand-secondary bg-brand-highlight/20"
                    : "border-brand-border bg-white hover:border-brand-secondary"
                }`}
              >
                <div className="text-xl">{t.emoji}</div>
                <div className="font-medium text-brand-primary text-sm">{t.label}</div>
                <div className="text-xs text-brand-muted">{t.desc}</div>
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="font-display text-lg font-semibold text-brand-primary">Basic info</h3>
          <div className="grid grid-cols-2 gap-3">
            <input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              placeholder="First name" className="px-4 py-3 rounded-xl border border-brand-border bg-white text-sm" />
            <input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              placeholder="Last name" className="px-4 py-3 rounded-xl border border-brand-border bg-white text-sm" />
          </div>
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Phone" className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white text-sm" />
          <input value={form.occupation} onChange={(e) => setForm({ ...form, occupation: e.target.value })}
            placeholder="Occupation" className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white text-sm" />
          <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })}
            placeholder="A short bio about you" className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white text-sm h-20" />
        </section>

        <BrandButton onClick={save} disabled={saving} className="w-full" size="lg">
          {saving ? "Saving..." : saved ? "✓ Saved" : "Save profile"}
        </BrandButton>
      </div>
    </div>
  );
}
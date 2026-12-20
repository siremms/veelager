"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { getUser } from "@/lib/auth";
import { TopBar } from "@/components/TopBar";
import { BrandButton } from "@/components/BrandButton";
import { useRouter } from "next/navigation";
import { MapPin, Plus, ChevronDown, ChevronUp } from "lucide-react";

export default function AdminLocationsPage() {
  const router = useRouter();
  const me = getUser();
  const isStaff = me?.role === "ADMIN" || me?.role === "STAFF";

  const [cities, setCities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [cityForm, setCityForm] = useState({ name: "", state: "" });
  const [busy, setBusy] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [hoodName, setHoodName] = useState("");
  const [hoodBusy, setHoodBusy] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    try { setCities(await api("/api/admin/cities")); }
    catch { setCities([]); }
    finally { setLoading(false); }
  }

  useEffect(() => {
    if (!isStaff) router.replace("/dashboard");
    load();
  }, [isStaff, router]);

  async function createCity(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await api("/api/admin/cities", {
        method: "POST",
        body: JSON.stringify(cityForm),
      });
      setCityForm({ name: "", state: "" });
      await load();
    } catch (e: any) { setError(e.message); }
    finally { setBusy(false); }
  }

  async function createNeighborhood(cityId: string) {
    if (!hoodName.trim()) return;
    setError("");
    setHoodBusy(true);
    try {
      await api("/api/admin/neighborhoods", {
        method: "POST",
        body: JSON.stringify({ cityId, name: hoodName }),
      });
      setHoodName("");
      await load();
    } catch (e: any) { setError(e.message); }
    finally { setHoodBusy(false); }
  }

  return (
    <div>
      <TopBar title="Locations" />
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h2 className="font-display text-xl font-semibold text-brand-primary">Cities & neighborhoods</h2>
          <p className="text-sm text-brand-muted mt-1">Add the cities and areas where Veelagers operates. Then create properties under them.</p>
        </div>

        {/* Create city */}
        <form onSubmit={createCity} className="rounded-2xl bg-white border border-brand-border p-4 space-y-2">
          <div className="text-sm font-medium text-brand-primary mb-1">Add a city</div>
          <div className="grid grid-cols-2 gap-2">
            <input required value={cityForm.name} onChange={(e) => setCityForm({ ...cityForm, name: e.target.value })}
              placeholder="City name (e.g. Lagos)" className="px-3 py-2 rounded-xl border border-brand-border text-sm bg-white" />
            <input required value={cityForm.state} onChange={(e) => setCityForm({ ...cityForm, state: e.target.value })}
              placeholder="State (e.g. Lagos)" className="px-3 py-2 rounded-xl border border-brand-border text-sm bg-white" />
          </div>
          {error && <p className="text-xs text-red-600">{error}</p>}
          <BrandButton type="submit" size="sm" disabled={busy}>
            <Plus size={14} /> {busy ? "Adding..." : "Add city"}
          </BrandButton>
        </form>

        {/* City list */}
        {loading ? (
          <div className="space-y-2">{[...Array(3)].map((_, i) => <div key={i} className="h-16 rounded-2xl bg-brand-surface animate-pulse" />)}</div>
        ) : cities.length === 0 ? (
          <div className="rounded-2xl bg-brand-surface p-6 text-center text-sm text-brand-muted">
            No cities yet. Add your first city above.
          </div>
        ) : (
          <div className="space-y-2">
            {cities.map((city) => (
              <div key={city.id} className="rounded-2xl bg-white border border-brand-border overflow-hidden">
                <button
                  onClick={() => { setExpanded(expanded === city.id ? null : city.id); setHoodName(""); }}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-brand-surface transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-brand-secondary" />
                    <span className="font-medium text-brand-primary text-sm">{city.name}</span>
                    <span className="text-xs text-brand-muted">· {city.state}</span>
                    <span className="text-xs text-brand-muted ml-2">({city.neighborhoods?.length || 0} areas)</span>
                  </div>
                  {expanded === city.id ? <ChevronUp size={16} className="text-brand-muted" /> : <ChevronDown size={16} className="text-brand-muted" />}
                </button>

                {expanded === city.id && (
                  <div className="px-4 pb-4 pt-1 border-t border-brand-border">
                    {city.neighborhoods?.length === 0 ? (
                      <div className="text-xs text-brand-muted py-2">No neighborhoods yet.</div>
                    ) : (
                      <div className="flex flex-wrap gap-2 mb-3">
                        {city.neighborhoods.map((n: any) => (
                          <span key={n.id} className="px-2.5 py-1 rounded-full bg-brand-surface border border-brand-border text-xs text-brand-primary">
                            {n.name}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-2 mt-2">
                      <input
                        value={hoodName}
                        onChange={(e) => setHoodName(e.target.value)}
                        placeholder="Add neighborhood..."
                        className="flex-1 px-3 py-2 rounded-xl border border-brand-border text-sm bg-white"
                      />
                      <BrandButton size="sm" onClick={() => createNeighborhood(city.id)} disabled={hoodBusy || !hoodName.trim()}>
                        {hoodBusy ? "Adding..." : "Add"}
                      </BrandButton>
                    </div>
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
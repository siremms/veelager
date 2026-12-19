"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { BrandButton } from "@/components/BrandButton";
import { MapPin, Shield, ArrowLeft } from "lucide-react";
import { isLoggedIn } from "@/lib/auth";

type Detail = {
  id: string;
  label: string;
  rent: number;
  deposit: number;
  status: string;
  genderPref?: string;
  photos: string[];
  unit: {
    name: string;
    type: string;
    serviceFee: number;
    property: {
      name: string;
      address: string;
      description?: string;
      amenities: string[];
      houseRules: string[];
      photos: string[];
      videos: string[];
      neighborhood: { name: string; city: { name: string } };
    };
  };
};

const naira = (n: number) => `₦${n.toLocaleString()}`;

export default function ListingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [detail, setDetail] = useState<Detail | null>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    api<Detail>(`/api/listings/${params.id}`)
      .then(setDetail)
      .catch(() => setDetail(null))
      .finally(() => setLoading(false));
  }, [params.id]);

  async function submitApplication() {
    if (!isLoggedIn()) return router.push("/login");
    setApplying(true);
    try {
      await api("/api/applications", {
        method: "POST",
        body: JSON.stringify({ roomId: params.id, formData: { note } }),
      });
      router.push("/dashboard");
    } catch (e: any) {
      alert(e.message);
    } finally {
      setApplying(false);
    }
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-secondary border-t-transparent rounded-full animate-spin" /></div>;
  if (!detail) return <div className="min-h-screen flex items-center justify-center text-brand-muted">Listing not found</div>;

  const p = detail.unit.property;
  const photos = detail.photos?.length ? detail.photos : p.photos?.length ? p.photos : [];

  return (
    <main className="min-h-screen bg-brand-bg pb-24">
      <div className="max-w-3xl mx-auto">
        {/* Media gallery */}
        <div className="relative">
          <div className="relative h-72 md:h-96">
            {photos.length > 0 ? (
              <img src={photos[0]} alt={p.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-brand-surface flex items-center justify-center text-brand-muted text-sm">No photo yet</div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/60 to-transparent pointer-events-none" />
            <button onClick={() => router.back()} className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center z-10">
              <ArrowLeft size={20} className="text-brand-primary" />
            </button>
            {photos.length > 1 && (
              <div className="absolute bottom-3 left-3 px-2 py-1 rounded-full bg-black/50 text-white text-xs">
                {photos.length} photos
              </div>
            )}
          </div>

          {photos.length > 1 && (
            <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 py-2 bg-white">
              {photos.slice(1).map((url, i) => (
                <div key={i} className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-brand-border">
                  <img src={url} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-4 -mt-6 relative">
          <div className="bg-white rounded-2xl p-5 shadow-soft">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="font-display text-2xl font-semibold text-brand-primary">{p.name}</h1>
                <div className="flex items-center gap-1 text-sm text-brand-muted mt-1">
                  <MapPin size={14} />
                  <span>{p.neighborhood.name}, {p.neighborhood.city.name}</span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-brand-highlight/20 text-brand-primary text-xs font-medium">{detail.label}</span>
            </div>

            <div className="mt-4 flex items-end justify-between">
              <div>
                <div className="font-display text-3xl font-semibold text-brand-primary">{naira(detail.rent)}</div>
                <div className="text-xs text-brand-muted">per year · {naira(detail.unit.serviceFee)} service fee</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-brand-muted">Deposit</div>
                <div className="font-medium text-brand-primary">{naira(detail.deposit)}</div>
              </div>
            </div>
          </div>
        </div>

        {p.description && (
          <section className="px-4 mt-6">
            <h2 className="font-display text-lg font-semibold text-brand-primary mb-2">About this home</h2>
            <p className="text-sm text-brand-muted leading-relaxed">{p.description}</p>
          </section>
        )}

        {p.videos && p.videos.length > 0 && (
          <section className="px-4 mt-6">
            <h2 className="font-display text-lg font-semibold text-brand-primary mb-3">Video tour</h2>
            <div className="space-y-3">
              {p.videos.map((url, i) => (
                <video
                  key={i}
                  src={url}
                  controls
                  playsInline
                  className="w-full rounded-2xl border border-brand-border shadow-card"
                />
              ))}
            </div>
          </section>
        )}

        {p.amenities?.length > 0 && (
          <section className="px-4 mt-6">
            <h2 className="font-display text-lg font-semibold text-brand-primary mb-3">Amenities</h2>
            <div className="flex flex-wrap gap-2">
              {p.amenities.map((a) => (
                <span key={a} className="px-3 py-1.5 rounded-full bg-brand-surface text-sm text-brand-primary border border-brand-border">{a}</span>
              ))}
            </div>
          </section>
        )}

        {p.houseRules?.length > 0 && (
          <section className="px-4 mt-6">
            <h2 className="font-display text-lg font-semibold text-brand-primary mb-3">House rules</h2>
            <ul className="space-y-2">
              {p.houseRules.map((r) => (
                <li key={r} className="flex items-start gap-2 text-sm text-brand-muted">
                  <Shield size={16} className="text-brand-secondary mt-0.5 shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-brand-border p-4 pb-safe z-30">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <div className="flex-1">
            <div className="font-display text-lg font-semibold text-brand-primary">{naira(detail.rent)}<span className="text-sm text-brand-muted font-sans"> /yr</span></div>
          </div>
          <BrandButton onClick={() => setApplyOpen(true)} disabled={detail.status !== "VACANT"}>
            {detail.status === "VACANT" ? "Apply now" : "Not available"}
          </BrandButton>
        </div>
      </div>

      {applyOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={() => setApplyOpen(false)}>
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl font-semibold text-brand-primary mb-3">Apply for {detail.label}</h3>
            <p className="text-sm text-brand-muted mb-3">Our team will review your application and contact you within 24 hours.</p>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Tell us a bit about yourself and when you'd like to move in..."
              className="w-full p-3 rounded-xl border border-brand-border text-sm h-24 focus:outline-none focus:border-brand-secondary"
            />
            <div className="mt-4 flex gap-3">
              <BrandButton variant="outline" className="flex-1" onClick={() => setApplyOpen(false)}>Cancel</BrandButton>
              <BrandButton className="flex-1" onClick={submitApplication} disabled={applying}>
                {applying ? "Submitting..." : "Submit application"}
              </BrandButton>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
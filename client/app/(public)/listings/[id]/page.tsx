"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { BrandButton } from "@/components/BrandButton";
import { MapPin, Shield, ArrowLeft, Upload, X, Users, CheckCircle2 } from "lucide-react";
import { isLoggedIn, getUser } from "@/lib/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

type Plan = {
  plan: string;
  label: string;
  installments: number;
  totalForYear: number;
  perInstallment: number;
};

type RoomMate = {
  id: string;
  label: string;
  status: string;
  occupant: { firstName: string; lastName: string; initials: string } | null;
};

type Detail = {
  id: string;
  label: string;
  rent: number;
  deposit: number;
  status: string;
  genderPref?: string;
  photos: string[];
  plans: Plan[];
  capacity: number;
  filled: number;
  remaining: number;
  roomMates: RoomMate[];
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
const ID_TYPES = ["NIN", "International Passport", "Driver's License", "Voter's Card"];

export default function ListingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [detail, setDetail] = useState<Detail | null>(null);
  const [loading, setLoading] = useState(true);
  const [applyOpen, setApplyOpen] = useState(false);

  useEffect(() => {
    api<Detail>(`/api/listings/${params.id}`)
      .then(setDetail)
      .catch(() => setDetail(null))
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-secondary border-t-transparent rounded-full animate-spin" /></div>;
  if (!detail) return <div className="min-h-screen flex items-center justify-center text-brand-muted">Listing not found</div>;

  const p = detail.unit.property;
  const photos = detail.photos?.length ? detail.photos : p.photos?.length ? p.photos : [];
  const isFull = detail.remaining === 0;
  const occupiedMates = detail.roomMates.filter((rm) => rm.occupant);

  return (
    <main className="min-h-screen bg-brand-bg pb-24">
      <div className="max-w-3xl mx-auto">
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

            {/* Occupancy card */}
            <div className="mt-4 rounded-2xl bg-brand-surface border border-brand-border p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users size={18} className="text-brand-secondary" />
                  <span className="font-medium text-brand-primary text-sm">
                    {isFull ? "House full" : `${detail.remaining} ${detail.remaining === 1 ? "room" : "rooms"} left`}
                  </span>
                </div>
                <span className="text-xs text-brand-muted">
                  {detail.filled} of {detail.capacity} rooms taken
                </span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-white overflow-hidden">
                <div className="h-full bg-brand-secondary transition-all" style={{ width: `${detail.capacity ? (detail.filled / detail.capacity) * 100 : 0}%` }} />
              </div>
              {occupiedMates.length > 0 && (
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {occupiedMates.slice(0, 4).map((rm) => (
                      <div
                        key={rm.id}
                        className="w-8 h-8 rounded-full bg-brand-primary text-white text-xs font-semibold flex items-center justify-center ring-2 ring-white"
                        title={`${rm.occupant!.firstName} ${rm.occupant!.lastName}`}
                      >
                        {rm.occupant!.initials}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs text-brand-muted">
                    {occupiedMates.length} {occupiedMates.length === 1 ? "housemate so far" : "housemates so far"}
                  </span>
                </div>
              )}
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

        {/* The house — who lives where */}
        {detail.roomMates && detail.roomMates.length > 0 && (
          <section className="px-4 mt-6">
            <h2 className="font-display text-lg font-semibold text-brand-primary mb-1">The house</h2>
            <p className="text-xs text-brand-muted mb-3">Who you'll be living with</p>
            <div className="rounded-2xl bg-white border border-brand-border divide-y divide-brand-border">
              {detail.roomMates.map((rm) => (
                <div key={rm.id} className="flex items-center justify-between px-4 py-3">
                  <div className="flex items-center gap-3">
                    {rm.occupant ? (
                      <div className="w-9 h-9 rounded-full bg-brand-primary text-white text-xs font-semibold flex items-center justify-center">
                        {rm.occupant.initials}
                      </div>
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-brand-surface border-2 border-dashed border-brand-border flex items-center justify-center">
                        <Users size={14} className="text-brand-muted" />
                      </div>
                    )}
                    <div>
                      <div className="font-medium text-brand-primary text-sm">
                        {rm.occupant ? `${rm.occupant.firstName} ${rm.occupant.lastName}` : "Open room"}
                      </div>
                      <div className="text-xs text-brand-muted">{rm.label}</div>
                    </div>
                  </div>
                  {rm.occupant ? (
                    <CheckCircle2 size={18} className="text-green-600" />
                  ) : (
                    <span className="text-xs text-brand-muted">Available</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Payment plans */}
        {detail.plans && detail.plans.length > 0 && (
          <section className="px-4 mt-6">
            <h2 className="font-display text-lg font-semibold text-brand-primary mb-3">Payment plans</h2>
            <div className="space-y-2">
              {detail.plans.map((plan) => (
                <div key={plan.plan} className="rounded-2xl bg-white border border-brand-border p-4 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-brand-primary text-sm">{plan.label}</div>
                    <div className="text-xs text-brand-muted">
                      {plan.installments === 1 ? "1 payment" : `${plan.installments} payments`}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-lg font-semibold text-brand-primary">{naira(plan.perInstallment)}</div>
                    <div className="text-xs text-brand-muted">
                      {plan.plan === "ANNUAL" ? "per year" : `every ${plan.installments === 12 ? "month" : plan.installments === 4 ? "quarter" : "6 months"}`}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-brand-muted mt-2">Annual plan has no premium. Other plans include a small convenience premium.</p>
          </section>
        )}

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
                <video key={i} src={url} controls playsInline className="w-full rounded-2xl border border-brand-border shadow-card" />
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
            {!isFull && <div className="text-xs text-brand-muted">from {naira(Math.round(detail.rent * 1.20 / 12))}/mo</div>}
          </div>
          <BrandButton onClick={() => {
            if (!isLoggedIn()) return router.push("/login");
            setApplyOpen(true);
          }} disabled={detail.status !== "VACANT" || isFull}>
            {isFull ? "House full" : detail.status !== "VACANT" ? "This room is taken" : "Apply now"}
          </BrandButton>
        </div>
      </div>

      {applyOpen && detail && (
        <ApplicationModal detail={detail} onClose={() => setApplyOpen(false)} onSuccess={() => router.push("/dashboard")} />
      )}
    </main>
  );
}

function ApplicationModal({ detail, onClose, onSuccess }: { detail: Detail; onClose: () => void; onSuccess: () => void }) {
  const user = getUser();
  const [form, setForm] = useState({
    fullName: user ? `${user.firstName} ${user.lastName}` : "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    occupation: "",
    employerOrSchool: "",
    moveInDate: "",
    stayDuration: "",
    idType: "NIN",
    idNumber: "",
    emergencyName: "",
    emergencyPhone: "",
    paymentPlan: "ANNUAL",
    note: "",
  });
  const [idDocUrl, setIdDocUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function uploadId(file: File) {
    setUploading(true);
    setError("");
    try {
      const token = localStorage.getItem("vlg_token");
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch(`${API_URL}/api/uploads`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setIdDocUrl(`${API_URL}${data.url}`);
    } catch (e: any) { setError(e.message); }
    finally { setUploading(false); }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!idDocUrl) return setError("Please upload your ID document");
    setSubmitting(true);
    try {
      await api("/api/applications", {
        method: "POST",
        body: JSON.stringify({ roomId: detail.id, ...form, idDocumentUrl: idDocUrl }),
      });
      onSuccess();
    } catch (e: any) { setError(e.message); }
    finally { setSubmitting(false); }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto" onClick={onClose}>
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-lg p-5 max-h-[95vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-display text-xl font-semibold text-brand-primary mb-1">Apply for {detail.unit.property.name} · {detail.label}</h3>
        <p className="text-sm text-brand-muted mb-4">Fill in your details and upload your ID. Our team will review and reach out.</p>

        <form onSubmit={submit} className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <input required value={form.fullName} onChange={(e) => update("fullName", e.target.value)}
              placeholder="Full name" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
            <input required value={form.phone} onChange={(e) => update("phone", e.target.value)}
              placeholder="Phone number" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={form.dateOfBirth} onChange={(e) => update("dateOfBirth", e.target.value)}
              placeholder="Date of birth" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
            <select value={form.gender} onChange={(e) => update("gender", e.target.value)}
              className="px-3 py-2 rounded-xl border border-brand-border text-sm bg-white">
              <option value="">Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Prefer not to say</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input value={form.occupation} onChange={(e) => update("occupation", e.target.value)}
              placeholder="Occupation" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
            <input value={form.employerOrSchool} onChange={(e) => update("employerOrSchool", e.target.value)}
              placeholder="Employer / School" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={form.moveInDate} onChange={(e) => update("moveInDate", e.target.value)}
              className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
            <select value={form.stayDuration} onChange={(e) => update("stayDuration", e.target.value)}
              className="px-3 py-2 rounded-xl border border-brand-border text-sm bg-white">
              <option value="">Stay duration</option>
              <option>3 months</option>
              <option>6 months</option>
              <option>12 months</option>
              <option>24 months+</option>
            </select>
          </div>

          <div className="border-t border-brand-border pt-3">
            <div className="text-xs font-medium text-brand-primary mb-2">Means of identification</div>
            <div className="grid grid-cols-2 gap-2">
              <select value={form.idType} onChange={(e) => update("idType", e.target.value)}
                className="px-3 py-2 rounded-xl border border-brand-border text-sm bg-white">
                {ID_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
              <input required value={form.idNumber} onChange={(e) => update("idNumber", e.target.value)}
                placeholder="ID number" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
            </div>
            <div className="mt-2">
              {idDocUrl ? (
                <div className="flex items-center gap-2 text-xs text-green-700 bg-green-50 border border-green-200 rounded-xl px-3 py-2">
                  <span className="flex-1 truncate">✓ Uploaded</span>
                  <button type="button" onClick={() => setIdDocUrl("")} className="text-red-600">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-border bg-white text-sm cursor-pointer hover:border-brand-secondary">
                  <Upload size={16} />
                  {uploading ? "Uploading..." : "Upload ID document"}
                  <input type="file" accept="image/*,application/pdf" className="hidden"
                    onChange={(e) => e.target.files?.[0] && uploadId(e.target.files[0])}
                    disabled={uploading} />
                </label>
              )}
            </div>
          </div>

          <div className="border-t border-brand-border pt-3">
            <div className="text-xs font-medium text-brand-primary mb-2">Emergency contact (optional)</div>
            <div className="grid grid-cols-2 gap-2">
              <input value={form.emergencyName} onChange={(e) => update("emergencyName", e.target.value)}
                placeholder="Name" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
              <input value={form.emergencyPhone} onChange={(e) => update("emergencyPhone", e.target.value)}
                placeholder="Phone" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
            </div>
          </div>

          <div className="border-t border-brand-border pt-3">
            <div className="text-xs font-medium text-brand-primary mb-2">Preferred payment plan</div>
            <div className="grid grid-cols-2 gap-2">
              {detail.plans?.map((plan) => (
                <button
                  key={plan.plan}
                  type="button"
                  onClick={() => update("paymentPlan", plan.plan)}
                  className={`text-left rounded-xl border p-2 transition-colors ${
                    form.paymentPlan === plan.plan
                      ? "border-brand-secondary bg-brand-highlight/20"
                      : "border-brand-border bg-white hover:border-brand-secondary"
                  }`}
                >
                  <div className="text-xs font-medium text-brand-primary">{plan.label}</div>
                  <div className="text-xs text-brand-muted">{naira(plan.perInstallment)} × {plan.installments}</div>
                </button>
              ))}
            </div>
          </div>

          <textarea value={form.note} onChange={(e) => update("note", e.target.value)}
            placeholder="Anything else we should know? (optional)"
            className="w-full px-3 py-2 rounded-xl border border-brand-border text-sm h-16" />

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-3 pt-2">
            <BrandButton type="button" variant="outline" className="flex-1" onClick={onClose}>Cancel</BrandButton>
            <BrandButton type="submit" className="flex-1" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit application"}
            </BrandButton>
          </div>
        </form>
      </div>
    </div>
  );
}













































// "use client";
// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { api } from "@/lib/api";
// import { BrandButton } from "@/components/BrandButton";
// import { MapPin, Shield, ArrowLeft, Upload, X, Users, CheckCircle2 } from "lucide-react";
// import { isLoggedIn, getUser } from "@/lib/auth";

// const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

// type Plan = {
//   plan: string;
//   label: string;
//   installments: number;
//   totalForYear: number;
//   perInstallment: number;
// };

// type RoomMate = {
//   id: string;
//   label: string;
//   status: string;
//   occupant: { firstName: string; lastName: string; initials: string } | null;
// };

// type Detail = {
//   id: string;
//   label: string;
//   rent: number;
//   deposit: number;
//   status: string;
//   genderPref?: string;
//   photos: string[];
//   plans: Plan[];
//   capacity: number;
//   filled: number;
//   remaining: number;
//   roomMates: RoomMate[];
//   unit: {
//     name: string;
//     type: string;
//     serviceFee: number;
//     property: {
//       name: string;
//       address: string;
//       description?: string;
//       amenities: string[];
//       houseRules: string[];
//       photos: string[];
//       videos: string[];
//       neighborhood: { name: string; city: { name: string } };
//     };
//   };
// };

// const naira = (n: number) => `₦${n.toLocaleString()}`;
// const ID_TYPES = ["NIN", "International Passport", "Driver's License", "Voter's Card"];

// export default function ListingDetailPage() {
//   const params = useParams();
//   const router = useRouter();
//   const [detail, setDetail] = useState<Detail | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [applyOpen, setApplyOpen] = useState(false);

//   useEffect(() => {
//     api<Detail>(`/api/listings/${params.id}`)
//       .then(setDetail)
//       .catch(() => setDetail(null))
//       .finally(() => setLoading(false));
//   }, [params.id]);

//   if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-secondary border-t-transparent rounded-full animate-spin" /></div>;
//   if (!detail) return <div className="min-h-screen flex items-center justify-center text-brand-muted">Listing not found</div>;

//   const p = detail.unit.property;
//   const photos = detail.photos?.length ? detail.photos : p.photos?.length ? p.photos : [];
//   const isFull = detail.remaining === 0;

//   return (
//     <main className="min-h-screen bg-brand-bg pb-24">
//       <div className="max-w-3xl mx-auto">
//         <div className="relative">
//           <div className="relative h-72 md:h-96">
//             {photos.length > 0 ? (
//               <img src={photos[0]} alt={p.name} className="w-full h-full object-cover" />
//             ) : (
//               <div className="w-full h-full bg-brand-surface flex items-center justify-center text-brand-muted text-sm">No photo yet</div>
//             )}
//             <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/60 to-transparent pointer-events-none" />
//             <button onClick={() => router.back()} className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center z-10">
//               <ArrowLeft size={20} className="text-brand-primary" />
//             </button>
//             {photos.length > 1 && (
//               <div className="absolute bottom-3 left-3 px-2 py-1 rounded-full bg-black/50 text-white text-xs">
//                 {photos.length} photos
//               </div>
//             )}
//           </div>

//           {photos.length > 1 && (
//             <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 py-2 bg-white">
//               {photos.slice(1).map((url, i) => (
//                 <div key={i} className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-brand-border">
//                   <img src={url} className="w-full h-full object-cover" />
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="px-4 -mt-6 relative">
//           <div className="bg-white rounded-2xl p-5 shadow-soft">
//             <div className="flex items-start justify-between gap-3">
//               <div>
//                 <h1 className="font-display text-2xl font-semibold text-brand-primary">{p.name}</h1>
//                 <div className="flex items-center gap-1 text-sm text-brand-muted mt-1">
//                   <MapPin size={14} />
//                   <span>{p.neighborhood.name}, {p.neighborhood.city.name}</span>
//                 </div>
//               </div>
//               <span className="px-2.5 py-1 rounded-full bg-brand-highlight/20 text-brand-primary text-xs font-medium">{detail.label}</span>
//             </div>

//             {/* Occupancy card */}
//             <div className="mt-4 rounded-2xl bg-brand-surface border border-brand-border p-4">
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center gap-2">
//                   <Users size={18} className="text-brand-secondary" />
//                   <span className="font-medium text-brand-primary text-sm">
//                     {isFull ? "Fully rented" : `${detail.remaining} ${detail.remaining === 1 ? "spot" : "spots"} left`}
//                   </span>
//                 </div>
//                 <span className="text-xs text-brand-muted">{detail.filled} of {detail.capacity} filled</span>
//               </div>
//               <div className="mt-2 h-2 rounded-full bg-white overflow-hidden">
//                 <div className="h-full bg-brand-secondary transition-all" style={{ width: `${detail.capacity ? (detail.filled / detail.capacity) * 100 : 0}%` }} />
//               </div>
//               {/* Housemates preview */}
//               {detail.roomMates.filter((rm) => rm.occupant).length > 0 && (
//                 <div className="mt-3 flex items-center gap-2">
//                   <div className="flex -space-x-2">
//                     {detail.roomMates
//                       .filter((rm) => rm.occupant)
//                       .slice(0, 4)
//                       .map((rm) => (
//                         <div
//                           key={rm.id}
//                           className="w-8 h-8 rounded-full bg-brand-primary text-white text-xs font-semibold flex items-center justify-center ring-2 ring-white"
//                           title={`${rm.occupant!.firstName} ${rm.occupant!.lastName}`}
//                         >
//                           {rm.occupant!.initials}
//                         </div>
//                       ))}
//                   </div>
//                   <span className="text-xs text-brand-muted">
//                     {detail.roomMates.filter((rm) => rm.occupant).length} {detail.roomMates.filter((rm) => rm.occupant).length === 1 ? "person lives" : "people live"} here
//                   </span>
//                 </div>
//               )}
//             </div>

//             <div className="mt-4 flex items-end justify-between">
//               <div>
//                 <div className="font-display text-3xl font-semibold text-brand-primary">{naira(detail.rent)}</div>
//                 <div className="text-xs text-brand-muted">per year · {naira(detail.unit.serviceFee)} service fee</div>
//               </div>
//               <div className="text-right">
//                 <div className="text-xs text-brand-muted">Deposit</div>
//                 <div className="font-medium text-brand-primary">{naira(detail.deposit)}</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Roommates — who lives where */}
//         {detail.roomMates && detail.roomMates.length > 0 && (
//           <section className="px-4 mt-6">
//             <h2 className="font-display text-lg font-semibold text-brand-primary mb-3">The house</h2>
//             <div className="rounded-2xl bg-white border border-brand-border divide-y divide-brand-border">
//               {detail.roomMates.map((rm) => (
//                 <div key={rm.id} className="flex items-center justify-between px-4 py-3">
//                   <div className="flex items-center gap-3">
//                     {rm.occupant ? (
//                       <div className="w-9 h-9 rounded-full bg-brand-primary text-white text-xs font-semibold flex items-center justify-center">
//                         {rm.occupant.initials}
//                       </div>
//                     ) : (
//                       <div className="w-9 h-9 rounded-full bg-brand-surface border-2 border-dashed border-brand-border flex items-center justify-center">
//                         <Users size={14} className="text-brand-muted" />
//                       </div>
//                     )}
//                     <div>
//                       <div className="font-medium text-brand-primary text-sm">
//                         {rm.occupant ? `${rm.occupant.firstName} ${rm.occupant.lastName}` : "Open spot"}
//                       </div>
//                       <div className="text-xs text-brand-muted">{rm.label}</div>
//                     </div>
//                   </div>
//                   {rm.occupant ? (
//                     <CheckCircle2 size={18} className="text-green-600" />
//                   ) : (
//                     <span className="text-xs text-brand-muted">Available</span>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Payment plans */}
//         {detail.plans && detail.plans.length > 0 && (
//           <section className="px-4 mt-6">
//             <h2 className="font-display text-lg font-semibold text-brand-primary mb-3">Payment plans</h2>
//             <div className="space-y-2">
//               {detail.plans.map((plan) => (
//                 <div key={plan.plan} className="rounded-2xl bg-white border border-brand-border p-4 flex items-center justify-between">
//                   <div>
//                     <div className="font-medium text-brand-primary text-sm">{plan.label}</div>
//                     <div className="text-xs text-brand-muted">
//                       {plan.installments === 1 ? "1 payment" : `${plan.installments} payments`}
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <div className="font-display text-lg font-semibold text-brand-primary">{naira(plan.perInstallment)}</div>
//                     <div className="text-xs text-brand-muted">
//                       {plan.plan === "ANNUAL" ? "per year" : `every ${plan.installments === 12 ? "month" : plan.installments === 4 ? "quarter" : "6 months"}`}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <p className="text-xs text-brand-muted mt-2">Annual plan has no premium. Other plans include a small convenience premium.</p>
//           </section>
//         )}

//         {p.description && (
//           <section className="px-4 mt-6">
//             <h2 className="font-display text-lg font-semibold text-brand-primary mb-2">About this home</h2>
//             <p className="text-sm text-brand-muted leading-relaxed">{p.description}</p>
//           </section>
//         )}

//         {p.videos && p.videos.length > 0 && (
//           <section className="px-4 mt-6">
//             <h2 className="font-display text-lg font-semibold text-brand-primary mb-3">Video tour</h2>
//             <div className="space-y-3">
//               {p.videos.map((url, i) => (
//                 <video key={i} src={url} controls playsInline className="w-full rounded-2xl border border-brand-border shadow-card" />
//               ))}
//             </div>
//           </section>
//         )}

//         {p.amenities?.length > 0 && (
//           <section className="px-4 mt-6">
//             <h2 className="font-display text-lg font-semibold text-brand-primary mb-3">Amenities</h2>
//             <div className="flex flex-wrap gap-2">
//               {p.amenities.map((a) => (
//                 <span key={a} className="px-3 py-1.5 rounded-full bg-brand-surface text-sm text-brand-primary border border-brand-border">{a}</span>
//               ))}
//             </div>
//           </section>
//         )}

//         {p.houseRules?.length > 0 && (
//           <section className="px-4 mt-6">
//             <h2 className="font-display text-lg font-semibold text-brand-primary mb-3">House rules</h2>
//             <ul className="space-y-2">
//               {p.houseRules.map((r) => (
//                 <li key={r} className="flex items-start gap-2 text-sm text-brand-muted">
//                   <Shield size={16} className="text-brand-secondary mt-0.5 shrink-0" />
//                   <span>{r}</span>
//                 </li>
//               ))}
//             </ul>
//           </section>
//         )}
//       </div>

//       <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-brand-border p-4 pb-safe z-30">
//         <div className="max-w-3xl mx-auto flex items-center gap-3">
//           <div className="flex-1">
//             <div className="font-display text-lg font-semibold text-brand-primary">{naira(detail.rent)}<span className="text-sm text-brand-muted font-sans"> /yr</span></div>
//             {!isFull && <div className="text-xs text-brand-muted">from {naira(Math.round(detail.rent * 1.20 / 12))}/mo</div>}
//           </div>
//           <BrandButton onClick={() => {
//             if (!isLoggedIn()) return router.push("/login");
//             setApplyOpen(true);
//           }} disabled={detail.status !== "VACANT" || isFull}>
//             {isFull ? "Fully rented" : detail.status !== "VACANT" ? "This room is taken" : "Apply now"}
//           </BrandButton>
//         </div>
//       </div>

//       {applyOpen && detail && (
//         <ApplicationModal detail={detail} onClose={() => setApplyOpen(false)} onSuccess={() => router.push("/dashboard")} />
//       )}
//     </main>
//   );
// }

// // ---------- Application modal (unchanged from previous chunk) ----------
// function ApplicationModal({ detail, onClose, onSuccess }: { detail: Detail; onClose: () => void; onSuccess: () => void }) {
//   const user = getUser();
//   const [form, setForm] = useState({
//     fullName: user ? `${user.firstName} ${user.lastName}` : "",
//     phone: "",
//     dateOfBirth: "",
//     gender: "",
//     occupation: "",
//     employerOrSchool: "",
//     moveInDate: "",
//     stayDuration: "",
//     idType: "NIN",
//     idNumber: "",
//     emergencyName: "",
//     emergencyPhone: "",
//     paymentPlan: "ANNUAL",
//     note: "",
//   });
//   const [idDocUrl, setIdDocUrl] = useState("");
//   const [uploading, setUploading] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState("");

//   const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

//   async function uploadId(file: File) {
//     setUploading(true);
//     setError("");
//     try {
//       const token = localStorage.getItem("vlg_token");
//       const fd = new FormData();
//       fd.append("file", file);
//       const res = await fetch(`${API_URL}/api/uploads`, {
//         method: "POST",
//         headers: { Authorization: `Bearer ${token}` },
//         body: fd,
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || "Upload failed");
//       setIdDocUrl(`${API_URL}${data.url}`);
//     } catch (e: any) { setError(e.message); }
//     finally { setUploading(false); }
//   }

//   async function submit(e: React.FormEvent) {
//     e.preventDefault();
//     setError("");
//     if (!idDocUrl) return setError("Please upload your ID document");
//     setSubmitting(true);
//     try {
//       await api("/api/applications", {
//         method: "POST",
//         body: JSON.stringify({ roomId: detail.id, ...form, idDocumentUrl: idDocUrl }),
//       });
//       onSuccess();
//     } catch (e: any) { setError(e.message); }
//     finally { setSubmitting(false); }
//   }

//   return (
//     <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto" onClick={onClose}>
//       <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-lg p-5 max-h-[95vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
//         <h3 className="font-display text-xl font-semibold text-brand-primary mb-1">Apply for {detail.unit.property.name} · {detail.label}</h3>
//         <p className="text-sm text-brand-muted mb-4">Fill in your details and upload your ID. Our team will review and reach out.</p>

//         <form onSubmit={submit} className="space-y-3">
//           <div className="grid grid-cols-2 gap-2">
//             <input required value={form.fullName} onChange={(e) => update("fullName", e.target.value)}
//               placeholder="Full name" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
//             <input required value={form.phone} onChange={(e) => update("phone", e.target.value)}
//               placeholder="Phone number" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
//           </div>

//           <div className="grid grid-cols-2 gap-2">
//             <input type="date" value={form.dateOfBirth} onChange={(e) => update("dateOfBirth", e.target.value)}
//               placeholder="Date of birth" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
//             <select value={form.gender} onChange={(e) => update("gender", e.target.value)}
//               className="px-3 py-2 rounded-xl border border-brand-border text-sm bg-white">
//               <option value="">Gender</option>
//               <option>Male</option>
//               <option>Female</option>
//               <option>Prefer not to say</option>
//             </select>
//           </div>

//           <div className="grid grid-cols-2 gap-2">
//             <input value={form.occupation} onChange={(e) => update("occupation", e.target.value)}
//               placeholder="Occupation" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
//             <input value={form.employerOrSchool} onChange={(e) => update("employerOrSchool", e.target.value)}
//               placeholder="Employer / School" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
//           </div>

//           <div className="grid grid-cols-2 gap-2">
//             <input type="date" value={form.moveInDate} onChange={(e) => update("moveInDate", e.target.value)}
//               className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
//             <select value={form.stayDuration} onChange={(e) => update("stayDuration", e.target.value)}
//               className="px-3 py-2 rounded-xl border border-brand-border text-sm bg-white">
//               <option value="">Stay duration</option>
//               <option>3 months</option>
//               <option>6 months</option>
//               <option>12 months</option>
//               <option>24 months+</option>
//             </select>
//           </div>

//           <div className="border-t border-brand-border pt-3">
//             <div className="text-xs font-medium text-brand-primary mb-2">Means of identification</div>
//             <div className="grid grid-cols-2 gap-2">
//               <select value={form.idType} onChange={(e) => update("idType", e.target.value)}
//                 className="px-3 py-2 rounded-xl border border-brand-border text-sm bg-white">
//                 {ID_TYPES.map((t) => <option key={t}>{t}</option>)}
//               </select>
//               <input required value={form.idNumber} onChange={(e) => update("idNumber", e.target.value)}
//                 placeholder="ID number" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
//             </div>
//             <div className="mt-2">
//               {idDocUrl ? (
//                 <div className="flex items-center gap-2 text-xs text-green-700 bg-green-50 border border-green-200 rounded-xl px-3 py-2">
//                   <span className="flex-1 truncate">✓ Uploaded</span>
//                   <button type="button" onClick={() => setIdDocUrl("")} className="text-red-600">
//                     <X size={14} />
//                   </button>
//                 </div>
//               ) : (
//                 <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-border bg-white text-sm cursor-pointer hover:border-brand-secondary">
//                   <Upload size={16} />
//                   {uploading ? "Uploading..." : "Upload ID document"}
//                   <input type="file" accept="image/*,application/pdf" className="hidden"
//                     onChange={(e) => e.target.files?.[0] && uploadId(e.target.files[0])}
//                     disabled={uploading} />
//                 </label>
//               )}
//             </div>
//           </div>

//           <div className="border-t border-brand-border pt-3">
//             <div className="text-xs font-medium text-brand-primary mb-2">Emergency contact (optional)</div>
//             <div className="grid grid-cols-2 gap-2">
//               <input value={form.emergencyName} onChange={(e) => update("emergencyName", e.target.value)}
//                 placeholder="Name" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
//               <input value={form.emergencyPhone} onChange={(e) => update("emergencyPhone", e.target.value)}
//                 placeholder="Phone" className="px-3 py-2 rounded-xl border border-brand-border text-sm" />
//             </div>
//           </div>

//           <div className="border-t border-brand-border pt-3">
//             <div className="text-xs font-medium text-brand-primary mb-2">Preferred payment plan</div>
//             <div className="grid grid-cols-2 gap-2">
//               {detail.plans?.map((plan) => (
//                 <button
//                   key={plan.plan}
//                   type="button"
//                   onClick={() => update("paymentPlan", plan.plan)}
//                   className={`text-left rounded-xl border p-2 transition-colors ${
//                     form.paymentPlan === plan.plan
//                       ? "border-brand-secondary bg-brand-highlight/20"
//                       : "border-brand-border bg-white hover:border-brand-secondary"
//                   }`}
//                 >
//                   <div className="text-xs font-medium text-brand-primary">{plan.label}</div>
//                   <div className="text-xs text-brand-muted">{naira(plan.perInstallment)} × {plan.installments}</div>
//                 </button>
//               ))}
//             </div>
//           </div>

//           <textarea value={form.note} onChange={(e) => update("note", e.target.value)}
//             placeholder="Anything else we should know? (optional)"
//             className="w-full px-3 py-2 rounded-xl border border-brand-border text-sm h-16" />

//           {error && <p className="text-sm text-red-600">{error}</p>}

//           <div className="flex gap-3 pt-2">
//             <BrandButton type="button" variant="outline" className="flex-1" onClick={onClose}>Cancel</BrandButton>
//             <BrandButton type="submit" className="flex-1" disabled={submitting}>
//               {submitting ? "Submitting..." : "Submit application"}
//             </BrandButton>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }
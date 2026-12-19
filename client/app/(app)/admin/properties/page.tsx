"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { getUser } from "@/lib/auth";
import { TopBar } from "@/components/TopBar";
import { BrandButton } from "@/components/BrandButton";
import { useRouter } from "next/navigation";
import { X, Image as ImageIcon, Video } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function AdminNewPropertyPage() {
  const router = useRouter();
  const me = getUser();
  const isStaff = me?.role === "ADMIN" || me?.role === "STAFF";
  const [cities, setCities] = useState<any[]>([]);
  const [form, setForm] = useState({
    cityId: "", neighborhoodId: "", name: "", address: "", description: "",
    amenities: "Wi-Fi, 24/7 Security, Backup Power, Water",
    houseRules: "No smoking indoors, Quiet hours after 10pm, Guests by approval",
    unitName: "Flat A", serviceFee: 50000,
    roomLabel: "Room 1", rent: 900000, deposit: 150000, genderPref: "ANY",
  });
  const [photos, setPhotos] = useState<string[]>([]);
  const [videos, setVideos] = useState<string[]>([]);
  const [uploading, setUploading] = useState<"photo" | "video" | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isStaff) router.replace("/dashboard");
    api("/api/admin/geo").then(setCities).catch(() => {});
  }, [isStaff, router]);

  const update = (k: string, v: any) => setForm((f) => ({ ...f, [k]: v }));
  const city = cities.find((c) => c.id === form.cityId);

  async function uploadFile(file: File, kind: "photo" | "video") {
    setUploading(kind);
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
      const fullUrl = `${API_URL}${data.url}`;
      if (data.type === "video") setVideos((v) => [...v, fullUrl]);
      else setPhotos((p) => [...p, fullUrl]);
    } catch (e: any) { alert(e.message); }
    finally { setUploading(null); }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await api("/api/admin/properties", {
        method: "POST",
        body: JSON.stringify({
          neighborhoodId: form.neighborhoodId,
          name: form.name,
          address: form.address,
          description: form.description,
          amenities: form.amenities.split(",").map((s) => s.trim()).filter(Boolean),
          houseRules: form.houseRules.split(",").map((s) => s.trim()).filter(Boolean),
          photos,
          videos,
          unit: {
            name: form.unitName, type: "shared_flat", serviceFee: Number(form.serviceFee),
            rooms: [{ label: form.roomLabel, rent: Number(form.rent), deposit: Number(form.deposit), genderPref: form.genderPref }],
          },
        }),
      });
      router.replace("/listings");
    } catch (e: any) { alert(e.message); }
    finally { setBusy(false); }
  }

  return (
    <div>
      <TopBar title="Add property" />
      <form onSubmit={submit} className="max-w-2xl mx-auto px-4 py-6 space-y-3">
        <select required value={form.cityId} onChange={(e) => update("cityId", e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white text-sm">
          <option value="">Select city</option>
          {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>

        {city && (
          <>
            <select required value={form.neighborhoodId} onChange={(e) => update("neighborhoodId", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white text-sm">
              <option value="">Select neighborhood</option>
              {city.neighborhoods.map((n: any) => <option key={n.id} value={n.id}>{n.name}</option>)}
            </select>
            {city.neighborhoods.length === 0 && (
              <p className="text-xs text-red-600">
                No neighborhoods in {city.name} yet. Ask admin to seed them first.
              </p>
            )}
          </>
        )}

        <input required placeholder="Property name" value={form.name} onChange={(e) => update("name", e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white text-sm" />
        <input required placeholder="Address" value={form.address} onChange={(e) => update("address", e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white text-sm" />
        <textarea placeholder="Description" value={form.description} onChange={(e) => update("description", e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white text-sm h-20" />
        <input placeholder="Amenities (comma separated)" value={form.amenities} onChange={(e) => update("amenities", e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white text-sm" />
        <input placeholder="House rules (comma separated)" value={form.houseRules} onChange={(e) => update("houseRules", e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white text-sm" />

        <div>
          <label className="block text-sm font-medium text-brand-primary mb-2">Photos</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {photos.map((url, i) => (
              <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden border border-brand-border">
                <img src={url} className="w-full h-full object-cover" />
                <button type="button" onClick={() => setPhotos((p) => p.filter((_, x) => x !== i))}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 text-white flex items-center justify-center">
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-border bg-white text-sm cursor-pointer hover:border-brand-secondary">
            <ImageIcon size={16} />
            {uploading === "photo" ? "Uploading..." : "Add photos"}
            <input type="file" accept="image/*" className="hidden"
              onChange={(e) => e.target.files?.[0] && uploadFile(e.target.files[0], "photo")}
              disabled={uploading === "photo"} />
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-brand-primary mb-2">Video tour</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {videos.map((url, i) => (
              <div key={i} className="relative w-32 h-20 rounded-xl overflow-hidden border border-brand-border bg-black">
                <video src={url} className="w-full h-full object-cover" />
                <button type="button" onClick={() => setVideos((v) => v.filter((_, x) => x !== i))}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 text-white flex items-center justify-center">
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-border bg-white text-sm cursor-pointer hover:border-brand-secondary">
            <Video size={16} />
            {uploading === "video" ? "Uploading..." : "Add video tour"}
            <input type="file" accept="video/*" className="hidden"
              onChange={(e) => e.target.files?.[0] && uploadFile(e.target.files[0], "video")}
              disabled={uploading === "video"} />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input placeholder="Unit name" value={form.unitName} onChange={(e) => update("unitName", e.target.value)}
            className="px-4 py-3 rounded-xl border border-brand-border bg-white text-sm" />
          <input type="number" placeholder="Service fee" value={form.serviceFee} onChange={(e) => update("serviceFee", e.target.value)}
            className="px-4 py-3 rounded-xl border border-brand-border bg-white text-sm" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <input placeholder="Room label" value={form.roomLabel} onChange={(e) => update("roomLabel", e.target.value)}
            className="px-4 py-3 rounded-xl border border-brand-border bg-white text-sm" />
          <input type="number" placeholder="Rent (₦)" value={form.rent} onChange={(e) => update("rent", e.target.value)}
            className="px-4 py-3 rounded-xl border border-brand-border bg-white text-sm" />
          <input type="number" placeholder="Deposit (₦)" value={form.deposit} onChange={(e) => update("deposit", e.target.value)}
            className="px-4 py-3 rounded-xl border border-brand-border bg-white text-sm" />
        </div>

        <BrandButton type="submit" className="w-full" size="lg" disabled={busy}>
          {busy ? "Creating..." : "Create property"}
        </BrandButton>
      </form>
    </div>
  );
}
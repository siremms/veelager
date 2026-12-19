import Link from "next/link";
import { MapPin } from "lucide-react";

export type Listing = {
  roomId: string;
  title: string;
  city: string;
  neighborhood: string;
  propertyName: string;
  address: string;
  photos: string[];
  videos?: string[];
  rent: number;
  deposit: number;
  serviceFee: number;
  genderPref?: string;
  availableFrom?: string;
  status: string;
};

const naira = (n: number) => `₦${n.toLocaleString()}`;

export function ListingCard({ listing }: { listing: Listing }) {
  const img = listing.photos?.[0] || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800";
  return (
    <Link href={`/listings/${listing.roomId}`} className="group block rounded-2xl overflow-hidden bg-white shadow-card border border-brand-border hover:shadow-soft transition-shadow">
      <div className="relative h-48 overflow-hidden">
        <img src={img} alt={listing.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <span className="absolute top-3 left-3 px-2 py-1 rounded-full bg-white/90 text-brand-primary text-xs font-medium">
          {listing.genderPref === "ANY" || !listing.genderPref ? "Mixed" : listing.genderPref.toLowerCase()}
        </span>
        {listing.status !== "VACANT" && (
          <div className="absolute inset-0 bg-brand-primary/60 flex items-center justify-center">
            <span className="px-3 py-1 rounded-full bg-white text-brand-primary text-xs font-medium">
              {listing.status === "OCCUPIED" ? "Taken" : listing.status.toLowerCase()}
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-display text-lg font-semibold text-brand-primary truncate">{listing.propertyName}</h3>
        <div className="flex items-center gap-1 text-sm text-brand-muted mt-1">
          <MapPin size={14} />
          <span className="truncate">{listing.neighborhood}, {listing.city}</span>
        </div>
        <div className="flex items-end justify-between mt-3">
          <div>
            <div className="font-display text-xl font-semibold text-brand-primary">{naira(listing.rent)}</div>
            <div className="text-xs text-brand-muted">per year</div>
          </div>
          <div className="text-xs text-brand-muted text-right">
            <div>Deposit</div>
            <div className="text-brand-primary font-medium">{naira(listing.deposit)}</div>
          </div>
        </div>
      </div>
    </Link>
  );
}
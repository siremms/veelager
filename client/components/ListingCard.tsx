import Link from "next/link";
import { MapPin, Users } from "lucide-react";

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
  unitName?: string;
  capacity?: number;
  filled?: number;
  remaining?: number;
  totalRooms?: number;
  housemates?: { firstName: string; lastName: string; initials: string }[];
};

const naira = (n: number) => `₦${n.toLocaleString()}`;

export function ListingCard({ listing }: { listing: Listing }) {
  const img = listing.photos?.[0] || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800";
  const capacity = listing.capacity ?? 1;
  const filled = listing.filled ?? 0;
  const remaining = listing.remaining ?? capacity;
  const housemates = listing.housemates ?? [];
  const isFull = remaining === 0;

  return (
    <Link href={`/listings/${listing.roomId}`} className="group block rounded-2xl overflow-hidden bg-white shadow-card border border-brand-border hover:shadow-soft transition-shadow">
      <div className="relative h-48 overflow-hidden">
        <img src={img} alt={listing.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

        <span className="absolute top-3 left-3 px-2 py-1 rounded-full bg-white/90 text-brand-primary text-xs font-medium">
          {listing.genderPref === "ANY" || !listing.genderPref ? "Mixed" : listing.genderPref.toLowerCase()}
        </span>

        {isFull ? (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-brand-primary text-white text-xs font-medium">
            House full
          </span>
        ) : (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-brand-highlight text-brand-primary text-xs font-semibold">
            {remaining} {remaining === 1 ? "room" : "rooms"} left
          </span>
        )}

        {listing.status !== "VACANT" && (
          <div className="absolute inset-0 bg-brand-primary/60 flex items-center justify-center">
            <span className="px-3 py-1 rounded-full bg-white text-brand-primary text-xs font-medium">
              This room is taken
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

        <div className="mt-3 flex items-center gap-2">
          <div className="flex -space-x-2">
            {housemates.slice(0, 3).map((h, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-full bg-brand-primary text-white text-[10px] font-semibold flex items-center justify-center ring-2 ring-white"
              >
                {h.initials}
              </div>
            ))}
            {housemates.length > 3 && (
              <div className="w-7 h-7 rounded-full bg-brand-surface border border-brand-border text-brand-primary text-[10px] font-semibold flex items-center justify-center ring-2 ring-white">
                +{housemates.length - 3}
              </div>
            )}
          </div>
          {housemates.length > 0 ? (
            <span className="text-xs text-brand-muted">
              {filled} of {capacity} rooms taken
            </span>
          ) : (
            <span className="text-xs text-brand-muted flex items-center gap-1">
              <Users size={12} /> No housemates yet
            </span>
          )}
        </div>

        <div className="mt-2 h-1 rounded-full bg-brand-surface overflow-hidden">
          <div
            className="h-full bg-brand-secondary transition-all"
            style={{ width: `${capacity ? (filled / capacity) * 100 : 0}%` }}
          />
        </div>

        <div className="flex items-end justify-between mt-3">
          <div>
            <div className="font-display text-xl font-semibold text-brand-primary">{naira(listing.rent)}</div>
            <div className="text-xs text-brand-muted">per year · from {naira(Math.round(listing.rent * 1.20 / 12))}/mo</div>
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
















































// import Link from "next/link";
// import { MapPin, Users } from "lucide-react";

// export type Listing = {
//   roomId: string;
//   title: string;
//   city: string;
//   neighborhood: string;
//   propertyName: string;
//   address: string;
//   photos: string[];
//   videos?: string[];
//   rent: number;
//   deposit: number;
//   serviceFee: number;
//   genderPref?: string;
//   availableFrom?: string;
//   status: string;
//   unitName?: string;
//   capacity?: number;
//   filled?: number;
//   remaining?: number;
//   totalRooms?: number;
//   housemates?: { firstName: string; lastName: string; initials: string }[];
// };

// const naira = (n: number) => `₦${n.toLocaleString()}`;

// export function ListingCard({ listing }: { listing: Listing }) {
//   const img = listing.photos?.[0] || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800";
//   const capacity = listing.capacity ?? 1;
//   const filled = listing.filled ?? 0;
//   const remaining = listing.remaining ?? capacity;
//   const housemates = listing.housemates ?? [];
//   const isFull = remaining === 0;

//   return (
//     <Link href={`/listings/${listing.roomId}`} className="group block rounded-2xl overflow-hidden bg-white shadow-card border border-brand-border hover:shadow-soft transition-shadow">
//       {/* Image with overlay badges */}
//       <div className="relative h-48 overflow-hidden">
//         <img src={img} alt={listing.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

//         {/* Gender pref pill — top left */}
//         <span className="absolute top-3 left-3 px-2 py-1 rounded-full bg-white/90 text-brand-primary text-xs font-medium">
//           {listing.genderPref === "ANY" || !listing.genderPref ? "Mixed" : listing.genderPref.toLowerCase()}
//         </span>

//         {/* Availability badge — top right */}
//         {isFull ? (
//           <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-brand-primary text-white text-xs font-medium">
//             Fully rented
//           </span>
//         ) : (
//           <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-brand-highlight text-brand-primary text-xs font-semibold">
//             {remaining} {remaining === 1 ? "spot" : "spots"} left
//           </span>
//         )}

//         {/* Occupied overlay (room already taken) */}
//         {listing.status !== "VACANT" && (
//           <div className="absolute inset-0 bg-brand-primary/60 flex items-center justify-center">
//             <span className="px-3 py-1 rounded-full bg-white text-brand-primary text-xs font-medium">
//               This room is taken
//             </span>
//           </div>
//         )}
//       </div>

//       {/* Body */}
//       <div className="p-4">
//         <div className="flex items-start justify-between gap-2">
//           <h3 className="font-display text-lg font-semibold text-brand-primary truncate">{listing.propertyName}</h3>
//         </div>
//         <div className="flex items-center gap-1 text-sm text-brand-muted mt-1">
//           <MapPin size={14} />
//           <span className="truncate">{listing.neighborhood}, {listing.city}</span>
//         </div>

//         {/* Occupancy row */}
//         <div className="mt-3 flex items-center gap-2">
//           {/* Housemate avatars */}
//           <div className="flex -space-x-2">
//             {housemates.slice(0, 3).map((h, i) => (
//               <div
//                 key={i}
//                 className="w-7 h-7 rounded-full bg-brand-primary text-white text-[10px] font-semibold flex items-center justify-center ring-2 ring-white"
//               >
//                 {h.initials}
//               </div>
//             ))}
//             {housemates.length > 3 && (
//               <div className="w-7 h-7 rounded-full bg-brand-surface border border-brand-border text-brand-primary text-[10px] font-semibold flex items-center justify-center ring-2 ring-white">
//                 +{housemates.length - 3}
//               </div>
//             )}
//           </div>
//           {housemates.length > 0 ? (
//             <span className="text-xs text-brand-muted">
//               {filled} of {capacity} filled
//             </span>
//           ) : (
//             <span className="text-xs text-brand-muted flex items-center gap-1">
//               <Users size={12} /> {capacity} {capacity === 1 ? "spot" : "spots"} · no one yet
//             </span>
//           )}
//         </div>

//         {/* Capacity bar */}
//         <div className="mt-2 h-1 rounded-full bg-brand-surface overflow-hidden">
//           <div
//             className="h-full bg-brand-secondary transition-all"
//             style={{ width: `${capacity ? (filled / capacity) * 100 : 0}%` }}
//           />
//         </div>

//         {/* Price row */}
//         <div className="flex items-end justify-between mt-3">
//           <div>
//             <div className="font-display text-xl font-semibold text-brand-primary">{naira(listing.rent)}</div>
//             <div className="text-xs text-brand-muted">per year · from {naira(Math.round(listing.rent * 1.20 / 12))}/mo</div>
//           </div>
//           <div className="text-xs text-brand-muted text-right">
//             <div>Deposit</div>
//             <div className="text-brand-primary font-medium">{naira(listing.deposit)}</div>
//           </div>
//         </div>
//       </div>
//     </Link>
//   );
// }
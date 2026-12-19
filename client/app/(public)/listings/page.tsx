"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api } from "@/lib/api";
import { ListingCard, Listing } from "@/components/ListingCard";
import Link from "next/link";
import { Search } from "lucide-react";
import { Logo } from "@/components/Logo";

const CITIES = ["All", "Lagos", "Abuja", "Port Harcourt", "Kaduna"];

export default function ListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState("All");
  const [query, setQuery] = useState("");
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  useEffect(() => {
    setLoading(true);
    const q = city === "All" ? "" : `?city=${city}`;
    api<Listing[]>(`/api/listings${q}`)
      .then(setListings)
      .catch(() => setListings([]))
      .finally(() => setLoading(false));
  }, [city]);

  const filtered = listings.filter((l) =>
    query
      ? (l.propertyName + l.neighborhood + l.city).toLowerCase().includes(query.toLowerCase())
      : true
  );

  const visibleListings = showAvailableOnly
    ? filtered.filter((l) => l.status === "VACANT")
    : filtered;

  return (
    <main className="min-h-screen bg-brand-bg">
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-brand-border">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Logo size="md" />
          <Link href="/dashboard" className="text-sm px-4 py-2 rounded-full bg-brand-primary text-white">My dashboard</Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <h1 className="font-display text-3xl font-semibold text-brand-primary">Find your room</h1>
        <p className="text-brand-muted mt-1">Verified shared homes across 4 cities.</p>

        <div className="mt-5 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by area or building..."
            className="w-full pl-10 pr-4 py-3 rounded-2xl border border-brand-border bg-white focus:outline-none focus:border-brand-secondary text-sm"
          />
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {CITIES.map((c) => (
            <button
              key={c}
              onClick={() => setCity(c)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm border transition-colors ${
                city === c
                  ? "bg-brand-primary text-white border-brand-primary"
                  : "bg-white text-brand-primary border-brand-border hover:border-brand-secondary"
              }`}
            >
              {c}
            </button>
          ))}
          <button
            onClick={() => setShowAvailableOnly((v) => !v)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm border transition-colors ${
              showAvailableOnly
                ? "bg-brand-secondary text-white border-brand-secondary"
                : "bg-white text-brand-primary border-brand-border hover:border-brand-secondary"
            }`}
          >
            Available only
          </button>
        </div>

        <div className="mt-6">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-72 rounded-2xl bg-brand-surface animate-pulse" />
              ))}
            </div>
          ) : visibleListings.length === 0 ? (
            <div className="text-center py-16 text-brand-muted">
              No rooms available yet. Try another city.
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {visibleListings.map((l, i) => (
                <motion.div
                  key={l.roomId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <ListingCard listing={l} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
}




































// "use client";
// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import { api } from "@/lib/api";
// import { ListingCard, Listing } from "@/components/ListingCard";
// import Link from "next/link";
// import { Search } from "lucide-react";

// const CITIES = ["All", "Lagos", "Abuja", "Port Harcourt", "Kaduna"];

// export default function ListingsPage() {
//   const [listings, setListings] = useState<Listing[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [city, setCity] = useState("All");
//   const [query, setQuery] = useState("");
//   const [showAvailableOnly, setShowAvailableOnly] = useState(false);

//   useEffect(() => {
//     setLoading(true);
//     const q = city === "All" ? "" : `?city=${city}`;
//     api<Listing[]>(`/api/listings${q}`)
//       .then(setListings)
//       .catch(() => setListings([]))
//       .finally(() => setLoading(false));
//   }, [city]);

//   const filtered = listings.filter((l) =>
//     query
//       ? (l.propertyName + l.neighborhood + l.city).toLowerCase().includes(query.toLowerCase())
//       : true
//   );

//   const visibleListings = showAvailableOnly
//     ? filtered.filter((l) => l.status === "VACANT")
//     : filtered;

//   return (
//     <main className="min-h-screen bg-brand-bg">
//       <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-brand-border">
//         <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
//           <Link href="/" className="flex items-center gap-2">
//             <div className="w-8 h-8 rounded-xl bg-brand-primary text-white flex items-center justify-center font-display font-bold">V</div>
//             <span className="font-display text-lg font-semibold text-brand-primary hidden sm:inline">Veelagers</span>
//           </Link>
//           <Link href="/dashboard" className="text-sm px-4 py-2 rounded-full bg-brand-primary text-white">My dashboard</Link>
//         </div>
//       </header>

//       <div className="max-w-6xl mx-auto px-4 py-6">
//         <h1 className="font-display text-3xl font-semibold text-brand-primary">Find your room</h1>
//         <p className="text-brand-muted mt-1">Verified shared homes across 4 cities.</p>

//         <div className="mt-5 relative">
//           <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
//           <input
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             placeholder="Search by area or building..."
//             className="w-full pl-10 pr-4 py-3 rounded-2xl border border-brand-border bg-white focus:outline-none focus:border-brand-secondary text-sm"
//           />
//         </div>

//         <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-1">
//           {CITIES.map((c) => (
//             <button
//               key={c}
//               onClick={() => setCity(c)}
//               className={`whitespace-nowrap px-4 py-2 rounded-full text-sm border transition-colors ${
//                 city === c
//                   ? "bg-brand-primary text-white border-brand-primary"
//                   : "bg-white text-brand-primary border-brand-border hover:border-brand-secondary"
//               }`}
//             >
//               {c}
//             </button>
//           ))}
//           <button
//             onClick={() => setShowAvailableOnly((v) => !v)}
//             className={`whitespace-nowrap px-4 py-2 rounded-full text-sm border transition-colors ${
//               showAvailableOnly
//                 ? "bg-brand-secondary text-white border-brand-secondary"
//                 : "bg-white text-brand-primary border-brand-border hover:border-brand-secondary"
//             }`}
//           >
//             Available only
//           </button>
//         </div>

//         <div className="mt-6">
//           {loading ? (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//               {[...Array(6)].map((_, i) => (
//                 <div key={i} className="h-72 rounded-2xl bg-brand-surface animate-pulse" />
//               ))}
//             </div>
//           ) : visibleListings.length === 0 ? (
//             <div className="text-center py-16 text-brand-muted">
//               No rooms available yet. Try another city.
//             </div>
//           ) : (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
//             >
//               {visibleListings.map((l, i) => (
//                 <motion.div
//                   key={l.roomId}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: i * 0.05 }}
//                 >
//                   <ListingCard listing={l} />
//                 </motion.div>
//               ))}
//             </motion.div>
//           )}
//         </div>
//       </div>
//     </main>
//   );
// }
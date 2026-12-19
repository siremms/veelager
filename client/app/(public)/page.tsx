"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Home, Users, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/Logo";

const cities = [
  { name: "Lagos", img: "https://images.unsplash.com/photo-1568684337458-5b4d2f5b2a8e?w=800" },
  { name: "Abuja", img: "https://images.unsplash.com/photo-1552527417-6a0f5a4d0a5c?w=800" },
  { name: "Port Harcourt", img: "https://images.unsplash.com/photo-1578991624414-276ef23a534f?w=800" },
  { name: "Kaduna", img: "https://images.unsplash.com/photo-1600729933027-1d4d0f1e0c8a?w=800" },
];

const tribes = [
  { name: "Hustlers", tagline: "For the ones building careers", emoji: "💼" },
  { name: "Corpers", tagline: "Serving Nigeria, together", emoji: "🎖️" },
  { name: "Founders", tagline: "For the ones building businesses", emoji: "🚀" },
  { name: "Scholars", tagline: "For the ones chasing degrees", emoji: "📚" },
  { name: "Creators", tagline: "For the ones making culture", emoji: "🎨" },
  { name: "Explorers", tagline: "For the ones finding their way", emoji: "🧭" },
];

const HERO_IMAGE = "/hero.png";

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-brand-bg">
      {/* NAV — transparent over hero, solid on scroll */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/85 backdrop-blur-md border-b border-brand-border"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Logo size="md" variant={scrolled ? "dark" : "light"} />
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className={`text-sm transition-colors ${
                scrolled
                  ? "text-brand-muted hover:text-brand-primary"
                  : "text-white/90 hover:text-white"
              }`}
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className={`text-sm px-4 py-2 rounded-full transition-colors ${
                scrolled
                  ? "bg-brand-primary text-white hover:bg-brand-accent"
                  : "bg-white text-brand-primary hover:bg-white/90"
              }`}
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO with background image */}
      {/* <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={HERO_IMAGE}
            alt="Shared living"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/70 via-brand-primary/55 to-brand-primary/85" />
          <div className="absolute inset-0 bg-brand-primary/25 md:bg-transparent" />
        </div>

        <div className="max-w-4xl mx-auto px-4 pt-24 pb-16 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white text-xs font-medium mb-6 border border-white/20">
              Now live in 4 cities
            </span>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.05] tracking-tight drop-shadow-sm">
              Find your people.<br />
              <span className="text-brand-highlight">Share your space.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/85 max-w-xl mx-auto">
              Rent in Nigeria's best cities without the burden of paying alone. Verified housemates, managed homes, real savings.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Link
              href="/listings"
              className="px-6 py-3 rounded-full bg-brand-highlight text-brand-primary font-semibold hover:bg-white transition-colors flex items-center justify-center gap-2"
            >
              Browse rooms <ArrowRight size={18} />
            </Link>
            <Link
              href="/how-it-works"
              className="px-6 py-3 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm text-white font-medium hover:bg-white/20 transition-colors"
            >
              How it works
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/70"
          >
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} /> Verified members</span>
            <span className="flex items-center gap-1.5"><Home size={14} /> Managed homes</span>
            <span className="flex items-center gap-1.5"><Users size={14} /> Real community</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-1.5 rounded-full bg-white/80"
            />
          </div>
        </motion.div>
      </section> */}









{/* HERO with background image */}
<section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
  <div className="absolute inset-0 z-0">
    <img
      src={HERO_IMAGE}
      alt="Shared living"
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/70 via-brand-primary/55 to-brand-primary/85" />
    <div className="absolute inset-0 bg-brand-primary/25 md:bg-transparent" />
  </div>

  <div className="max-w-4xl mx-auto px-4 pt-24 pb-16 text-center relative z-10">
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
      <span className="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white text-xs font-medium mb-6 border border-white/20">
        Now live in 4 cities
      </span>
      <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.05] tracking-tight drop-shadow-sm">
        Find your people.<br />
        <span className="text-brand-highlight">Share your space.</span>
      </h1>
      <p className="mt-6 text-lg md:text-xl text-white/85 max-w-xl mx-auto">
        Rent in Nigeria's best cities without the burden of paying alone. Verified housemates, managed homes, real savings.
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15 }}
      className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
    >
      <Link
        href="/listings"
        className="px-6 py-3 rounded-full bg-brand-highlight text-brand-primary font-semibold hover:bg-white transition-colors flex items-center justify-center gap-2"
      >
        Browse rooms <ArrowRight size={18} />
      </Link>
      <Link
        href="/how-it-works"
        className="px-6 py-3 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm text-white font-medium hover:bg-white/20 transition-colors"
      >
        How it works
      </Link>
    </motion.div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/70"
    >
      <span className="flex items-center gap-1.5"><ShieldCheck size={14} /> Verified members</span>
      <span className="flex items-center gap-1.5"><Home size={14} /> Managed homes</span>
      <span className="flex items-center gap-1.5"><Users size={14} /> Real community</span>
    </motion.div>
  </div>

  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1, duration: 0.6 }}
    className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block z-10"
  >
    <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-1.5">
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-1 h-1.5 rounded-full bg-white/80"
      />
    </div>
  </motion.div>
</section>








      {/* CITIES */}
      <section className="px-4 py-16 bg-brand-surface">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl font-semibold text-brand-primary mb-2">Where we live</h2>
          <p className="text-brand-muted mb-8">Managed shared homes across Nigeria's fastest-growing cities.</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {cities.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link href={`/listings?city=${c.name}`} className="group block relative rounded-2xl overflow-hidden h-48 shadow-soft">
                  <img src={c.img} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/30 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white">
                    <MapPin size={14} />
                    <span className="font-display font-semibold">{c.name}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRIBES */}
      <section className="px-4 py-20 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-brand-primary mb-3">
            Built for your tribe.
          </h2>
          <p className="text-brand-muted max-w-lg mx-auto">
            Whether you're chasing a promotion, building something, or finding your path — there's a Veelagers community for you.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {tribes.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative rounded-2xl p-5 bg-white border border-brand-border shadow-card hover:border-brand-secondary hover:shadow-soft transition-all cursor-pointer"
            >
              <div className="text-3xl mb-2">{t.emoji}</div>
              <div className="font-display text-lg font-semibold text-brand-primary">{t.name}</div>
              <div className="text-xs text-brand-muted mt-1">{t.tagline}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-4 py-20 max-w-6xl mx-auto">
        <h2 className="font-display text-3xl font-semibold text-brand-primary mb-2 text-center">Simple, trustworthy, fair</h2>
        <p className="text-brand-muted text-center mb-12">Everything you'd expect from a great home — without the price of one alone.</p>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Home, title: "Discover", body: "Browse verified shared flats, studios, and whole units across 4 cities." },
            { icon: Users, title: "Match", body: "Apply. We vet you. We vet them. Compatible housemates, matched by preference." },
            { icon: ShieldCheck, title: "Move in", body: "Sign digitally, pay securely, and move in. We handle the house." },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white shadow-card border border-brand-border"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-highlight/20 flex items-center justify-center mb-4">
                <f.icon size={20} className="text-brand-secondary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-brand-primary mb-2">{f.title}</h3>
              <p className="text-sm text-brand-muted">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 bg-brand-primary text-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Logo size="md" variant="light" showWord={false} href={null} />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Ready to live smarter?</h2>
          <p className="text-white/80 mb-8">Join thousands of young Nigerians who've discovered that sharing a space can be a great thing.</p>
          <Link href="/register" className="inline-block px-8 py-3 rounded-full bg-brand-highlight text-brand-primary font-semibold hover:bg-white transition-colors">
            Create your account
          </Link>
        </div>
      </section>

      <footer className="px-4 py-10 border-t border-brand-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <Logo size="sm" />
          <p className="text-sm text-brand-muted text-center md:text-right">
            © {new Date().getFullYear()} Veelagers. Built with care for Nigeria.
          </p>
        </div>
      </footer>
    </main>
  );
}





































// "use client";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import { ArrowRight, MapPin, Home, Users, ShieldCheck } from "lucide-react";
// import { Logo } from "@/components/Logo";

// const cities = [
//   { name: "Lagos", img: "https://images.unsplash.com/photo-1568684337458-5b4d2f5b2a8e?w=800" },
//   { name: "Abuja", img: "https://images.unsplash.com/photo-1552527417-6a0f5a4d0a5c?w=800" },
//   { name: "Port Harcourt", img: "https://images.unsplash.com/photo-1578991624414-276ef23a534f?w=800" },
//   { name: "Kaduna", img: "https://images.unsplash.com/photo-1600729933027-1d4d0f1e0c8a?w=800" },
// ];

// const tribes = [
//   { name: "Hustlers", tagline: "For the ones building careers", emoji: "💼" },
//   { name: "Corpers", tagline: "Serving Nigeria, together", emoji: "🎖️" },
//   { name: "Founders", tagline: "For the ones building businesses", emoji: "🚀" },
//   { name: "Scholars", tagline: "For the ones chasing degrees", emoji: "📚" },
//   { name: "Creators", tagline: "For the ones making culture", emoji: "🎨" },
//   { name: "Explorers", tagline: "For the ones finding their way", emoji: "🧭" },
// ];

// export default function LandingPage() {
//   return (
//     <main className="min-h-screen bg-brand-bg">
//       <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-border">
//         <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
//           <Logo size="md" />
//           <div className="flex items-center gap-3">
//             <Link href="/login" className="text-sm text-brand-muted hover:text-brand-primary">Sign in</Link>
//             <Link href="/register" className="text-sm px-4 py-2 rounded-full bg-brand-primary text-white hover:bg-brand-accent transition-colors">
//               Get started
//             </Link>
//           </div>
//         </div>
//       </nav>

//       {/* HERO */}
//       <section className="relative px-4 pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
//         <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-surface via-white to-brand-surface" />
//         <div className="absolute top-20 right-0 w-72 h-72 rounded-full bg-brand-highlight/20 blur-3xl -z-10" />

//         <div className="max-w-4xl mx-auto text-center">
//           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
//             <span className="inline-block px-3 py-1 rounded-full bg-brand-highlight/20 text-brand-primary text-xs font-medium mb-6">
//               Now live in 4 cities
//             </span>
//             <h1 className="font-display text-4xl md:text-6xl font-semibold text-brand-primary leading-[1.1] tracking-tight">
//               Find your people.<br />
//               <span className="text-brand-secondary">Share your space.</span>
//             </h1>
//             <p className="mt-6 text-lg text-brand-muted max-w-xl mx-auto">
//               Rent in Nigeria's best cities without the burden of paying alone. Verified housemates, managed homes, real savings.
//             </p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.15 }}
//             className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
//           >
//             <Link href="/listings" className="px-6 py-3 rounded-full bg-brand-primary text-white font-medium hover:bg-brand-accent transition-colors flex items-center justify-center gap-2">
//               Browse rooms <ArrowRight size={18} />
//             </Link>
//             <Link href="/how-it-works" className="px-6 py-3 rounded-full border border-brand-border bg-white text-brand-primary font-medium hover:border-brand-secondary transition-colors">
//               How it works
//             </Link>
//           </motion.div>
//         </div>
//       </section>

//       {/* CITIES */}
//       <section className="px-4 py-16 bg-brand-surface">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="font-display text-3xl font-semibold text-brand-primary mb-2">Where we live</h2>
//           <p className="text-brand-muted mb-8">Managed shared homes across Nigeria's fastest-growing cities.</p>

//           <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//             {cities.map((c, i) => (
//               <motion.div
//                 key={c.name}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.08 }}
//               >
//                 <Link href={`/listings?city=${c.name}`} className="group block relative rounded-2xl overflow-hidden h-48 shadow-soft">
//                   <img src={c.img} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
//                   <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/30 to-transparent" />
//                   <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white">
//                     <MapPin size={14} />
//                     <span className="font-display font-semibold">{c.name}</span>
//                   </div>
//                 </Link>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* TRIBES */}
//       <section className="px-4 py-20 max-w-6xl mx-auto">
//         <div className="text-center mb-12">
//           <h2 className="font-display text-3xl md:text-4xl font-semibold text-brand-primary mb-3">
//             Built for your tribe.
//           </h2>
//           <p className="text-brand-muted max-w-lg mx-auto">
//             Whether you're chasing a promotion, building something, or finding your path — there's a Veelagers community for you.
//           </p>
//         </div>

//         <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//           {tribes.map((t, i) => (
//             <motion.div
//               key={t.name}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.08 }}
//               className="relative rounded-2xl p-5 bg-white border border-brand-border shadow-card hover:border-brand-secondary hover:shadow-soft transition-all cursor-pointer"
//             >
//               <div className="text-3xl mb-2">{t.emoji}</div>
//               <div className="font-display text-lg font-semibold text-brand-primary">{t.name}</div>
//               <div className="text-xs text-brand-muted mt-1">{t.tagline}</div>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* HOW IT WORKS */}
//       <section className="px-4 py-20 max-w-6xl mx-auto">
//         <h2 className="font-display text-3xl font-semibold text-brand-primary mb-2 text-center">Simple, trustworthy, fair</h2>
//         <p className="text-brand-muted text-center mb-12">Everything you'd expect from a great home — without the price of one alone.</p>

//         <div className="grid md:grid-cols-3 gap-6">
//           {[
//             { icon: Home, title: "Discover", body: "Browse verified shared flats, studios, and whole units across 4 cities." },
//             { icon: Users, title: "Match", body: "Apply. We vet you. We vet them. Compatible housemates, matched by preference." },
//             { icon: ShieldCheck, title: "Move in", body: "Sign digitally, pay securely, and move in. We handle the house." },
//           ].map((f, i) => (
//             <motion.div
//               key={f.title}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.1 }}
//               className="p-6 rounded-2xl bg-white shadow-card border border-brand-border"
//             >
//               <div className="w-10 h-10 rounded-xl bg-brand-highlight/20 flex items-center justify-center mb-4">
//                 <f.icon size={20} className="text-brand-secondary" />
//               </div>
//               <h3 className="font-display text-xl font-semibold text-brand-primary mb-2">{f.title}</h3>
//               <p className="text-sm text-brand-muted">{f.body}</p>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* CTA */}
//       <section className="px-4 py-20 bg-brand-primary text-white">
//         <div className="max-w-3xl mx-auto text-center">
//           <div className="flex justify-center mb-6">
//             <Logo size="md" variant="light" showWord={false} href={null} />
//           </div>
//           <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Ready to live smarter?</h2>
//           <p className="text-white/80 mb-8">Join thousands of young Nigerians who've discovered that sharing a space can be a great thing.</p>
//           <Link href="/register" className="inline-block px-8 py-3 rounded-full bg-brand-highlight text-brand-primary font-semibold hover:bg-white transition-colors">
//             Create your account
//           </Link>
//         </div>
//       </section>

//       <footer className="px-4 py-10 border-t border-brand-border">
//         <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
//           <Logo size="sm" />
//           <p className="text-sm text-brand-muted text-center md:text-right">
//             © {new Date().getFullYear()} Veelagers. Built with care for Nigeria.
//           </p>
//         </div>
//       </footer>
//     </main>
//   );
// }




































// "use client";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import { ArrowRight, MapPin, Home, Users, ShieldCheck } from "lucide-react";

// const cities = [
//   { name: "Lagos", img: "https://images.unsplash.com/photo-1568684337458-5b4d2f5b2a8e?w=800" },
//   { name: "Abuja", img: "https://images.unsplash.com/photo-1552527417-6a0f5a4d0a5c?w=800" },
//   { name: "Port Harcourt", img: "https://images.unsplash.com/photo-1578991624414-276ef23a534f?w=800" },
//   { name: "Kaduna", img: "https://images.unsplash.com/photo-1600729933027-1d4d0f1e0c8a?w=800" },
// ];

// const tribes = [
//   { name: "Hustlers", tagline: "For the ones building careers", emoji: "💼" },
//   { name: "Corpers", tagline: "Serving Nigeria, together", emoji: "🎖️" },
//   { name: "Founders", tagline: "For the ones building businesses", emoji: "🚀" },
//   { name: "Scholars", tagline: "For the ones chasing degrees", emoji: "📚" },
//   { name: "Creators", tagline: "For the ones making culture", emoji: "🎨" },
//   { name: "Explorers", tagline: "For the ones finding their way", emoji: "🧭" },
// ];

// export default function LandingPage() {
//   return (
//     <main className="min-h-screen bg-brand-bg">
//       <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-border">
//         <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
//           <Link href="/" className="flex items-center gap-2">
//             <div className="w-8 h-8 rounded-xl bg-brand-primary text-white flex items-center justify-center font-display font-bold">V</div>
//             <span className="font-display text-xl font-semibold text-brand-primary">Veelagers</span>
//           </Link>
//           <div className="flex items-center gap-3">
//             <Link href="/login" className="text-sm text-brand-muted hover:text-brand-primary">Sign in</Link>
//             <Link href="/register" className="text-sm px-4 py-2 rounded-full bg-brand-primary text-white hover:bg-brand-accent transition-colors">
//               Get started
//             </Link>
//           </div>
//         </div>
//       </nav>

//       {/* HERO */}
//       <section className="relative px-4 pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
//         <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-surface via-white to-brand-surface" />
//         <div className="absolute top-20 right-0 w-72 h-72 rounded-full bg-brand-highlight/20 blur-3xl -z-10" />

//         <div className="max-w-4xl mx-auto text-center">
//           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
//             <span className="inline-block px-3 py-1 rounded-full bg-brand-highlight/20 text-brand-primary text-xs font-medium mb-6">
//               Now live in 4 cities
//             </span>
//             <h1 className="font-display text-4xl md:text-6xl font-semibold text-brand-primary leading-[1.1] tracking-tight">
//               Find your people.<br />
//               <span className="text-brand-secondary">Share your space.</span>
//             </h1>
//             <p className="mt-6 text-lg text-brand-muted max-w-xl mx-auto">
//               Rent in Nigeria's best cities without the burden of paying alone. Verified housemates, managed homes, real savings.
//             </p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.15 }}
//             className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
//           >
//             <Link href="/listings" className="px-6 py-3 rounded-full bg-brand-primary text-white font-medium hover:bg-brand-accent transition-colors flex items-center justify-center gap-2">
//               Browse rooms <ArrowRight size={18} />
//             </Link>
//             <Link href="/how-it-works" className="px-6 py-3 rounded-full border border-brand-border bg-white text-brand-primary font-medium hover:border-brand-secondary transition-colors">
//               How it works
//             </Link>
//           </motion.div>
//         </div>
//       </section>

//       {/* CITIES */}
//       <section className="px-4 py-16 bg-brand-surface">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="font-display text-3xl font-semibold text-brand-primary mb-2">Where we live</h2>
//           <p className="text-brand-muted mb-8">Managed shared homes across Nigeria's fastest-growing cities.</p>

//           <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//             {cities.map((c, i) => (
//               <motion.div
//                 key={c.name}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.08 }}
//               >
//                 <Link href={`/listings?city=${c.name}`} className="group block relative rounded-2xl overflow-hidden h-48 shadow-soft">
//                   <img src={c.img} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
//                   <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/30 to-transparent" />
//                   <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white">
//                     <MapPin size={14} />
//                     <span className="font-display font-semibold">{c.name}</span>
//                   </div>
//                 </Link>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* TRIBES */}
//       <section className="px-4 py-20 max-w-6xl mx-auto">
//         <div className="text-center mb-12">
//           <h2 className="font-display text-3xl md:text-4xl font-semibold text-brand-primary mb-3">
//             Built for your tribe.
//           </h2>
//           <p className="text-brand-muted max-w-lg mx-auto">
//             Whether you're chasing a promotion, building something, or finding your path — there's a Veelagers community for you.
//           </p>
//         </div>

//         <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//           {tribes.map((t, i) => (
//             <motion.div
//               key={t.name}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.08 }}
//               className="relative rounded-2xl p-5 bg-white border border-brand-border shadow-card hover:border-brand-secondary hover:shadow-soft transition-all cursor-pointer"
//             >
//               <div className="text-3xl mb-2">{t.emoji}</div>
//               <div className="font-display text-lg font-semibold text-brand-primary">{t.name}</div>
//               <div className="text-xs text-brand-muted mt-1">{t.tagline}</div>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* HOW IT WORKS */}
//       <section className="px-4 py-20 max-w-6xl mx-auto">
//         <h2 className="font-display text-3xl font-semibold text-brand-primary mb-2 text-center">Simple, trustworthy, fair</h2>
//         <p className="text-brand-muted text-center mb-12">Everything you'd expect from a great home — without the price of one alone.</p>

//         <div className="grid md:grid-cols-3 gap-6">
//           {[
//             { icon: Home, title: "Discover", body: "Browse verified shared flats, studios, and whole units across 4 cities." },
//             { icon: Users, title: "Match", body: "Apply. We vet you. We vet them. Compatible housemates, matched by preference." },
//             { icon: ShieldCheck, title: "Move in", body: "Sign digitally, pay securely, and move in. We handle the house." },
//           ].map((f, i) => (
//             <motion.div
//               key={f.title}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.1 }}
//               className="p-6 rounded-2xl bg-white shadow-card border border-brand-border"
//             >
//               <div className="w-10 h-10 rounded-xl bg-brand-highlight/20 flex items-center justify-center mb-4">
//                 <f.icon size={20} className="text-brand-secondary" />
//               </div>
//               <h3 className="font-display text-xl font-semibold text-brand-primary mb-2">{f.title}</h3>
//               <p className="text-sm text-brand-muted">{f.body}</p>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* CTA */}
//       <section className="px-4 py-20 bg-brand-primary text-white">
//         <div className="max-w-3xl mx-auto text-center">
//           <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Ready to live smarter?</h2>
//           <p className="text-white/80 mb-8">Join thousands of young Nigerians who've discovered that sharing a space can be a great thing.</p>
//           <Link href="/register" className="inline-block px-8 py-3 rounded-full bg-brand-highlight text-brand-primary font-semibold hover:bg-white transition-colors">
//             Create your account
//           </Link>
//         </div>
//       </section>

//       <footer className="px-4 py-10 text-sm text-brand-muted text-center border-t border-brand-border">
//         © {new Date().getFullYear()} Veelagers. Built with care for Nigeria.
//       </footer>
//     </main>
//   );
// }








































// "use client";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import { ArrowRight, MapPin, Home, Users, ShieldCheck } from "lucide-react";

// const cities = [
//   { name: "Lagos", img: "https://images.unsplash.com/photo-1568684337458-5b4d2f5b2a8e?w=800" },
//   { name: "Abuja", img: "https://images.unsplash.com/photo-1552527417-6a0f5a4d0a5c?w=800" },
//   { name: "Port Harcourt", img: "https://images.unsplash.com/photo-1578991624414-276ef23a534f?w=800" },
//   { name: "Kaduna", img: "https://images.unsplash.com/photo-1600729933027-1d4d0f1e0c8a?w=800" },
// ];

// const tribes = [
//   { name: "Hustlers", tagline: "For the ones building careers", emoji: "💼", gradient: "from-brand-secondary to-brand-accent" },
//   { name: "Corpers", tagline: "Serving Nigeria, together", emoji: "🎖️", gradient: "from-brand-primary to-brand-secondary" },
//   { name: "Founders", tagline: "For the ones building businesses", emoji: "🚀", gradient: "from-brand-accent to-brand-highlight" },
//   { name: "Scholars", tagline: "For the ones chasing degrees", emoji: "📚", gradient: "from-brand-primary to-brand-accent" },
//   { name: "Creators", tagline: "For the ones making culture", emoji: "🎨", gradient: "from-brand-highlight to-brand-secondary" },
//   { name: "Explorers", tagline: "For the ones finding their way", emoji: "🧭", gradient: "from-brand-secondary to-brand-highlight" },
// ];

// export default function LandingPage() {
//   return (
//     <main className="min-h-screen bg-brand-bg">
//       <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-border">
//         <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
//           <Link href="/" className="flex items-center gap-2">
//             <div className="w-8 h-8 rounded-xl bg-brand-primary text-white flex items-center justify-center font-display font-bold">V</div>
//             <span className="font-display text-xl font-semibold text-brand-primary">Veelagers</span>
//           </Link>
//           <div className="flex items-center gap-3">
//             <Link href="/login" className="text-sm text-brand-muted hover:text-brand-primary">Sign in</Link>
//             <Link href="/register" className="text-sm px-4 py-2 rounded-full bg-brand-primary text-white hover:bg-brand-accent transition-colors">
//               Get started
//             </Link>
//           </div>
//         </div>
//       </nav>

//       {/* HERO */}
//       <section className="relative px-4 pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
//         <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-surface via-white to-brand-surface" />
//         <div className="absolute top-20 right-0 w-72 h-72 rounded-full bg-brand-highlight/20 blur-3xl -z-10" />

//         <div className="max-w-4xl mx-auto text-center">
//           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
//             <span className="inline-block px-3 py-1 rounded-full bg-brand-highlight/20 text-brand-primary text-xs font-medium mb-6">
//               Now live in 4 cities
//             </span>
//             <h1 className="font-display text-4xl md:text-6xl font-semibold text-brand-primary leading-[1.1] tracking-tight">
//               Find your people.<br />
//               <span className="text-brand-secondary">Share your space.</span>
//             </h1>
//             <p className="mt-6 text-lg text-brand-muted max-w-xl mx-auto">
//               Rent in Nigeria's best cities without the burden of paying alone. Verified housemates, managed homes, real savings.
//             </p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.15 }}
//             className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
//           >
//             <Link href="/listings" className="px-6 py-3 rounded-full bg-brand-primary text-white font-medium hover:bg-brand-accent transition-colors flex items-center justify-center gap-2">
//               Browse rooms <ArrowRight size={18} />
//             </Link>
//             <Link href="/how-it-works" className="px-6 py-3 rounded-full border border-brand-border bg-white text-brand-primary font-medium hover:border-brand-secondary transition-colors">
//               How it works
//             </Link>
//           </motion.div>
//         </div>
//       </section>

//       {/* CITIES */}
//       <section className="px-4 py-16 bg-brand-surface">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="font-display text-3xl font-semibold text-brand-primary mb-2">Where we live</h2>
//           <p className="text-brand-muted mb-8">Managed shared homes across Nigeria's fastest-growing cities.</p>

//           <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//             {cities.map((c, i) => (
//               <motion.div
//                 key={c.name}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.08 }}
//               >
//                 <Link href={`/listings?city=${c.name}`} className="group block relative rounded-2xl overflow-hidden h-48 shadow-soft">
//                   <img src={c.img} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
//                   <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/30 to-transparent" />
//                   <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white">
//                     <MapPin size={14} />
//                     <span className="font-display font-semibold">{c.name}</span>
//                   </div>
//                 </Link>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* TRIBES */}
//       <section className="px-4 py-20 max-w-6xl mx-auto">
//         <div className="text-center mb-12">
//           <h2 className="font-display text-3xl md:text-4xl font-semibold text-brand-primary mb-3">
//             Built for your tribe.
//           </h2>
//           <p className="text-brand-muted max-w-lg mx-auto">
//             Whether you're chasing a promotion, building something, or finding your path — there's a Veelagers community for you.
//           </p>
//         </div>

//         <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//           {tribes.map((t, i) => (
//             <motion.div
//               key={t.name}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.08 }}
//               className={`relative rounded-2xl p-5 bg-gradient-to-br ${t.gradient} text-white overflow-hidden shadow-card group hover:scale-[1.02] transition-transform cursor-pointer`}
//             >
//               <div className="text-3xl mb-2">{t.emoji}</div>
//               <div className="font-display text-lg font-semibold">{t.name}</div>
//               <div className="text-xs text-white/80 mt-1">{t.tagline}</div>
//               <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-white/10 blur-xl group-hover:scale-125 transition-transform" />
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* HOW IT WORKS */}
//       <section className="px-4 py-20 max-w-6xl mx-auto">
//         <h2 className="font-display text-3xl font-semibold text-brand-primary mb-2 text-center">Simple, trustworthy, fair</h2>
//         <p className="text-brand-muted text-center mb-12">Everything you'd expect from a great home — without the price of one alone.</p>

//         <div className="grid md:grid-cols-3 gap-6">
//           {[
//             { icon: Home, title: "Discover", body: "Browse verified shared flats, studios, and whole units across 4 cities." },
//             { icon: Users, title: "Match", body: "Apply. We vet you. We vet them. Compatible housemates, matched by preference." },
//             { icon: ShieldCheck, title: "Move in", body: "Sign digitally, pay securely, and move in. We handle the house." },
//           ].map((f, i) => (
//             <motion.div
//               key={f.title}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.1 }}
//               className="p-6 rounded-2xl bg-white shadow-card border border-brand-border"
//             >
//               <div className="w-10 h-10 rounded-xl bg-brand-highlight/20 flex items-center justify-center mb-4">
//                 <f.icon size={20} className="text-brand-secondary" />
//               </div>
//               <h3 className="font-display text-xl font-semibold text-brand-primary mb-2">{f.title}</h3>
//               <p className="text-sm text-brand-muted">{f.body}</p>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* CTA */}
//       <section className="px-4 py-20 bg-brand-primary text-white">
//         <div className="max-w-3xl mx-auto text-center">
//           <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Ready to live smarter?</h2>
//           <p className="text-white/80 mb-8">Join thousands of young Nigerians who've discovered that sharing a space can be a great thing.</p>
//           <Link href="/register" className="inline-block px-8 py-3 rounded-full bg-brand-highlight text-brand-primary font-semibold hover:bg-white transition-colors">
//             Create your account
//           </Link>
//         </div>
//       </section>

//       <footer className="px-4 py-10 text-sm text-brand-muted text-center border-t border-brand-border">
//         © {new Date().getFullYear()} Veelagers. Built with care for Nigeria.
//       </footer>
//     </main>
//   );
// }
"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, FileText, CheckCircle2, Home, ArrowRight } from "lucide-react";
import { Logo } from "@/components/Logo";

const steps = [
  { icon: Search, title: "1. Discover", body: "Browse verified shared rooms across 4 cities. Filter by area, price, or roommate preference." },
  { icon: FileText, title: "2. Apply", body: "Submit an application — tell us about yourself and when you'd like to move in. Our team reviews every application." },
  { icon: CheckCircle2, title: "3. Approval", body: "Once approved, we create your lease, share house rules, and set up your payment schedule. Chat opens automatically." },
  { icon: Home, title: "4. Move in", body: "Pay your deposit and rent securely. Move in on your date. We handle maintenance, cleaning, and any issues." },
];

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-brand-bg">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-border">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Logo size="md" />
          <Link href="/listings" className="text-sm px-4 py-2 rounded-full bg-brand-primary text-white">Browse rooms</Link>
        </div>
      </nav>

      <section className="px-4 py-16 max-w-3xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-5xl font-semibold text-brand-primary leading-tight"
        >
          Shared living,<br /><span className="text-brand-secondary">made simple.</span>
        </motion.h1>
        <p className="mt-4 text-brand-muted max-w-lg mx-auto">
          Veelagers takes the guesswork, cost, and stress out of shared rentals in Nigeria. Here's how it works.
        </p>
      </section>

      <section className="px-4 pb-16 max-w-3xl mx-auto">
        <div className="space-y-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl bg-white border border-brand-border p-5 shadow-card flex gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-highlight/20 flex items-center justify-center shrink-0">
                <s.icon size={22} className="text-brand-secondary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-brand-primary">{s.title}</h3>
                <p className="text-sm text-brand-muted mt-1">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/listings" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-primary text-white font-medium hover:bg-brand-accent transition-colors">
            Find your room <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { TopBar } from "@/components/TopBar";
import { Users } from "lucide-react";

export default function CommunityHubPage() {
  const [communities, setCommunities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("/api/communities").then(setCommunities).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const cities = communities.filter((c) => c.type === "CITY");
  const tribes = communities.filter((c) => c.type === "TRIBE");

  return (
    <div>
      <TopBar title="Communities" />
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-8">
        <div>
          <h2 className="font-display text-2xl font-semibold text-brand-primary">Find your people</h2>
          <p className="text-sm text-brand-muted mt-1">Communities are at the heart of Veelagers.</p>
        </div>

        {loading ? (
          <div className="space-y-2">{[...Array(4)].map((_, i) => <div key={i} className="h-16 rounded-2xl bg-brand-surface animate-pulse" />)}</div>
        ) : (
          <>
            <section>
              <h3 className="font-display text-lg font-semibold text-brand-primary mb-3">By city</h3>
              <div className="grid grid-cols-2 gap-3">
                {cities.map((c) => (
                  <Link key={c.id} href={`/community/${c.slug}`} className="rounded-2xl bg-white border border-brand-border p-4 hover:border-brand-secondary transition-colors">
                    <div className="text-2xl">{c.emoji}</div>
                    <div className="font-display font-semibold text-brand-primary mt-2 text-sm">{c.name}</div>
                    <div className="text-xs text-brand-muted mt-1 flex items-center gap-1">
                      <Users size={12} /> {c._count?.posts || 0} posts
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <section>
              <h3 className="font-display text-lg font-semibold text-brand-primary mb-3">By tribe</h3>
              <div className="space-y-2">
                {tribes.map((c) => (
                  <Link key={c.id} href={`/community/${c.slug}`} className="flex items-center gap-3 rounded-2xl bg-white border border-brand-border p-4 hover:border-brand-secondary transition-colors">
                    <div className="text-2xl">{c.emoji}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-brand-primary text-sm">{c.name}</div>
                      <div className="text-xs text-brand-muted truncate">{c.description}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
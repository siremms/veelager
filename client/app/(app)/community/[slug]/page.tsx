"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { BrandButton } from "@/components/BrandButton";
import { ArrowLeft, Send, Calendar, MapPin } from "lucide-react";

export default function CommunityDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [community, setCommunity] = useState<any>(null);
  const [body, setBody] = useState("");
  const [posting, setPosting] = useState(false);

  async function load() {
    try { setCommunity(await api(`/api/communities/${params.slug}`)); }
    catch { setCommunity(null); }
  }
  useEffect(() => { load(); }, [params.slug]);

  async function submitPost(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    setPosting(true);
    try {
      await api(`/api/communities/${params.slug}/posts`, {
        method: "POST",
        body: JSON.stringify({ body }),
      });
      setBody("");
      await load();
    } catch (e: any) { alert(e.message); }
    finally { setPosting(false); }
  }

  async function rsvp(eventId: string) {
    try {
      await api(`/api/communities/events/${eventId}/rsvp`, { method: "POST" });
      await load();
    } catch (e: any) { alert(e.message); }
  }

  if (!community) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-secondary border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-brand-border">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-3">
          <button onClick={() => router.back()} className="text-brand-muted"><ArrowLeft size={20} /></button>
          <h1 className="font-display text-lg font-semibold text-brand-primary truncate">{community.name}</h1>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div className="rounded-2xl bg-brand-primary text-white p-5">
          <div className="text-3xl">{community.emoji}</div>
          <h2 className="font-display text-xl font-semibold mt-2">{community.name}</h2>
          <p className="text-sm text-white/70 mt-1">{community.description}</p>
        </div>

        {community.events?.length > 0 && (
          <section>
            <h3 className="font-display text-lg font-semibold text-brand-primary mb-3">Upcoming events</h3>
            <div className="space-y-2">
              {community.events.map((ev: any) => (
                <div key={ev.id} className="rounded-2xl bg-white border border-brand-border p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-medium text-brand-primary text-sm">{ev.title}</div>
                      <div className="text-xs text-brand-muted mt-1 flex items-center gap-1">
                        <Calendar size={12} /> {new Date(ev.startsAt).toLocaleString()}
                      </div>
                      {ev.location && (
                        <div className="text-xs text-brand-muted mt-1 flex items-center gap-1">
                          <MapPin size={12} /> {ev.location}
                        </div>
                      )}
                      <div className="text-xs text-brand-muted mt-2">
                        {ev._count?.attendees || 0} attending{ev.capacity ? ` · capacity ${ev.capacity}` : ""}
                      </div>
                    </div>
                    <BrandButton size="sm" onClick={() => rsvp(ev.id)}>RSVP</BrandButton>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <form onSubmit={submitPost} className="rounded-2xl bg-white border border-brand-border p-3">
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={`Share something with ${community.name}...`}
            className="w-full text-sm resize-none focus:outline-none bg-transparent"
            rows={3}
          />
          <div className="flex justify-end mt-2">
            <BrandButton type="submit" size="sm" disabled={posting || !body.trim()}>
              <Send size={14} /> {posting ? "Posting..." : "Post"}
            </BrandButton>
          </div>
        </form>

        <section>
          <h3 className="font-display text-lg font-semibold text-brand-primary mb-3">Community feed</h3>
          {community.posts?.length === 0 ? (
            <div className="rounded-2xl bg-brand-surface p-6 text-center text-sm text-brand-muted">No posts yet. Be the first.</div>
          ) : (
            <div className="space-y-3">
              {community.posts.map((p: any) => (
                <div key={p.id} className="rounded-2xl bg-white border border-brand-border p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center text-xs font-semibold">
                      {p.author.firstName[0]}{p.author.lastName[0]}
                    </div>
                    <div className="text-sm font-medium text-brand-primary">{p.author.firstName} {p.author.lastName}</div>
                    <div className="text-xs text-brand-muted ml-auto">{new Date(p.createdAt).toLocaleDateString()}</div>
                  </div>
                  <p className="text-sm text-brand-primary whitespace-pre-wrap">{p.body}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
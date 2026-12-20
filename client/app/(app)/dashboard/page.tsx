"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { TopBar } from "@/components/TopBar";
import { StatusBadge } from "@/components/StatusBadge";
import { getUser } from "@/lib/auth";
import { ArrowRight, Home, MessageCircle, Wallet, MapPin, ClipboardList, PlusSquare, Users } from "lucide-react";

export default function DashboardPage() {
  const user = getUser();
  const isStaff = user?.role === "ADMIN" || user?.role === "STAFF";
  const [apps, setApps] = useState<any[]>([]);
  const [threads, setThreads] = useState<any[]>([]);

  useEffect(() => {
    api("/api/applications/mine").then(setApps).catch(() => {});
    api("/api/chat/threads").then(setThreads).catch(() => {});
  }, []);

  return (
    <div>
      {/* <TopBar title="Home" /> */}
      <TopBar />
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-brand-primary">
            Hi {user?.firstName} 👋
          </h2>
          <p className="text-sm text-brand-muted">
            {isStaff ? "Manage applications and conversations." : "Your shared living hub."}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <Link href="/listings" className="rounded-2xl bg-white border border-brand-border p-4 flex flex-col items-center gap-2 hover:border-brand-secondary transition-colors">
            <Home size={22} className="text-brand-secondary" />
            <span className="text-xs text-brand-primary font-medium">Find a room</span>
          </Link>
          <Link href="/community" className="rounded-2xl bg-white border border-brand-border p-4 flex flex-col items-center gap-2 hover:border-brand-secondary transition-colors">
            <Users size={22} className="text-brand-secondary" />
            <span className="text-xs text-brand-primary font-medium">Community</span>
          </Link>
          <Link href="/chat" className="rounded-2xl bg-white border border-brand-border p-4 flex flex-col items-center gap-2 hover:border-brand-secondary transition-colors">
            <MessageCircle size={22} className="text-brand-secondary" />
            <span className="text-xs text-brand-primary font-medium">Messages</span>
          </Link>
          <Link href="/payments" className="rounded-2xl bg-white border border-brand-border p-4 flex flex-col items-center gap-2 hover:border-brand-secondary transition-colors">
            <Wallet size={22} className="text-brand-secondary" />
            <span className="text-xs text-brand-primary font-medium">Payments</span>
          </Link>

          {/* {isStaff && (
            <>
              <Link href="/admin" className="rounded-2xl bg-brand-highlight/20 border border-brand-highlight/40 p-4 flex flex-col items-center gap-2 hover:border-brand-secondary transition-colors">
                <ClipboardList size={22} className="text-brand-primary" />
                <span className="text-brand-primary font-medium text-xs">Applications</span>
              </Link>
              <Link href="/admin/properties" className="rounded-2xl bg-brand-highlight/20 border border-brand-highlight/40 p-4 flex flex-col items-center gap-2 hover:border-brand-secondary transition-colors">
                <PlusSquare size={22} className="text-brand-primary" />
                <span className="text-brand-primary font-medium text-xs">Add property</span>
              </Link>
            </>
          )} */}

          {isStaff && (
  <>
          <Link href="/admin" className="rounded-2xl bg-brand-highlight/20 border border-brand-highlight/40 p-4 flex flex-col items-center gap-2 hover:border-brand-secondary transition-colors">
            <ClipboardList size={22} className="text-brand-primary" />
            <span className="text-brand-primary font-medium text-xs">Applications</span>
          </Link>
          <Link href="/admin/properties" className="rounded-2xl bg-brand-highlight/20 border border-brand-highlight/40 p-4 flex flex-col items-center gap-2 hover:border-brand-secondary transition-colors">
            <PlusSquare size={22} className="text-brand-primary" />
            <span className="text-brand-primary font-medium text-xs">Add property</span>
          </Link>
          <Link href="/admin/locations" className="rounded-2xl bg-brand-highlight/20 border border-brand-highlight/40 p-4 flex flex-col items-center gap-2 hover:border-brand-secondary transition-colors">
            <MapPin size={22} className="text-brand-primary" />
            <span className="text-brand-primary font-medium text-xs">Locations</span>
          </Link>
        </>
      )}
        </div>

        <section>
          <h3 className="font-display text-lg font-semibold text-brand-primary mb-3">Your applications</h3>
          {apps.length === 0 ? (
            <div className="rounded-2xl bg-brand-surface p-6 text-center text-sm text-brand-muted">
              No applications yet. <Link href="/listings" className="text-brand-secondary font-medium">Browse rooms</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {apps.map((a) => (
                <div key={a.id} className="rounded-2xl bg-white border border-brand-border p-4 flex items-center justify-between">
                  <div className="min-w-0">
                    <div className="font-medium text-brand-primary text-sm truncate">
                      {a.room?.unit?.property?.name} · {a.room?.label}
                    </div>
                    <div className="text-xs text-brand-muted mt-1">
                      Applied {new Date(a.createdAt).toLocaleDateString()}
                    </div>
                    {a.paymentPlan && (
                      <div className="text-xs text-brand-muted mt-0.5">
                        Plan: {a.paymentPlan.replace("_", " ").toLowerCase()}
                      </div>
                    )}
                  </div>
                  <StatusBadge status={a.status} />
                </div>
              ))}
            </div>
          )}
        </section>

        <section>
          <h3 className="font-display text-lg font-semibold text-brand-primary mb-3">Recent messages</h3>
          {threads.length === 0 ? (
            <div className="rounded-2xl bg-brand-surface p-6 text-center text-sm text-brand-muted">
              No conversations yet.
            </div>
          ) : (
            <div className="space-y-2">
              {threads.slice(0, 3).map((t) => (
                <Link key={t.id} href={`/chat/${t.id}`} className="rounded-2xl bg-white border border-brand-border p-4 flex items-center justify-between hover:border-brand-secondary transition-colors">
                  <div className="min-w-0">
                    <div className="font-medium text-brand-primary text-sm truncate">
                      {t.displayTitle || t.title || "Conversation"}
                    </div>
                    <div className="text-xs text-brand-muted truncate max-w-xs">
                      {t.lastMessage?.body || t.messages?.[0]?.body || "No messages yet"}
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-brand-muted shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
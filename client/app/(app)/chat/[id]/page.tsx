"use client";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import {api} from "@/lib/api";
import { getUser } from "@/lib/auth";
import { getSocket } from "@/lib/socket";
import { ArrowLeft, Send } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ChatThreadPage() {
  const params = useParams();
  const router = useRouter();
  const me = getUser();
  const [messages, setMessages] = useState<any[]>([]);
  const [body, setBody] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api(`/api/chat/threads/${params.id}/messages`).then(setMessages).catch(() => {});
    const socket = getSocket();
    socket.emit("thread:join", params.id);

    const onMessage = (m: any) => setMessages((prev) => prev.some((x) => x.id === m.id) ? prev : [...prev, m]);
    const onTyping = (d: any) => { if (d.userId !== me?.id) { setTyping(true); setTimeout(() => setTyping(false), 2000); } };

    socket.on("message:new", onMessage);
    socket.on("typing", onTyping);
    return () => {
      socket.emit("thread:leave", params.id);
      socket.off("message:new", onMessage);
      socket.off("typing", onTyping);
    };
  }, [params.id, me?.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    const text = body;
    setBody("");
    try {
      const msg = await api(`/api/chat/threads/${params.id}/messages`, {
        method: "POST",
        body: JSON.stringify({ body: text }),
      });
      setMessages((prev) => prev.some((x) => x.id === msg.id) ? prev : [...prev, msg]);
    } catch {}
  }

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg">
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-brand-border">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-3">
          <button onClick={() => router.back()} className="text-brand-muted"><ArrowLeft size={20} /></button>
          <h1 className="font-display text-lg font-semibold text-brand-primary">Conversation</h1>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4 max-w-2xl mx-auto w-full space-y-2">
        {messages.map((m) => {
          const mine = m.senderId === me?.id;
          return (
            <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${mine ? "bg-brand-primary text-white rounded-br-md" : "bg-white border border-brand-border text-brand-primary rounded-bl-md"}`}>
                {m.body}
                <div className={`text-[10px] mt-1 ${mine ? "text-white/60" : "text-brand-muted"}`}>
                  {new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>
              </div>
            </div>
          );
        })}
        {typing && <div className="text-xs text-brand-muted italic">typing…</div>}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={send} className="sticky bottom-0 bg-white border-t border-brand-border p-3 pb-safe">
        <div className="max-w-2xl mx-auto flex gap-2">
          <input
            value={body} onChange={(e) => { setBody(e.target.value); getSocket().emit("typing", { threadId: params.id }); }}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 rounded-full border border-brand-border bg-brand-surface text-sm focus:outline-none focus:border-brand-secondary"
          />
          <button type="submit" className="w-11 h-11 rounded-full bg-brand-primary text-white flex items-center justify-center active:scale-95 transition-transform">
            <Send size={18} />
          </button>
        </div>
      </form>
    </div>
  );
}
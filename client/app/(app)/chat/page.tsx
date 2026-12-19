"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { TopBar } from "@/components/TopBar";
import { MessageCircle } from "lucide-react";

export default function ChatListPage() {
  const [threads, setThreads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("/api/chat/threads").then(setThreads).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <TopBar title="Messages" />
      <div className="max-w-2xl mx-auto px-4 py-6">
        {loading ? (
          <div className="space-y-2">{[...Array(3)].map((_, i) => <div key={i} className="h-16 rounded-2xl bg-brand-surface animate-pulse" />)}</div>
        ) : threads.length === 0 ? (
          <div className="text-center py-16">
            <MessageCircle size={40} className="text-brand-border mx-auto" />
            <p className="mt-3 text-brand-muted text-sm">No conversations yet.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {threads.map((t) => (
              <Link key={t.id} href={`/chat/${t.id}`} className="flex items-center gap-3 rounded-2xl bg-white border border-brand-border p-4 hover:border-brand-secondary transition-colors">
                <div className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center font-display text-sm font-semibold shrink-0">
                  {(t.displayTitle || "V")[0]?.toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <div className="font-medium text-brand-primary text-sm truncate">{t.displayTitle}</div>
                    {t.lastMessage && <span className="text-xs text-brand-muted shrink-0 ml-2">{new Date(t.lastMessage.createdAt).toLocaleDateString()}</span>}
                  </div>
                  <div className="text-xs text-brand-muted truncate mt-0.5">
                    {t.lastMessage?.body || "No messages yet"}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

































// "use client";
// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { api } from "@/lib/api";
// import { TopBar } from "@/components/TopBar";
// import { MessageCircle } from "lucide-react";

// export default function ChatListPage() {
//   const [threads, setThreads] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api("/api/chat/threads").then(setThreads).catch(() => {}).finally(() => setLoading(false));
//   }, []);

//   return (
//     <div>
//       <TopBar title="Messages" />
//       <div className="max-w-2xl mx-auto px-4 py-6">
//         {loading ? (
//           <div className="space-y-2">{[...Array(3)].map((_, i) => <div key={i} className="h-16 rounded-2xl bg-brand-surface animate-pulse" />)}</div>
//         ) : threads.length === 0 ? (
//           <div className="text-center py-16">
//             <MessageCircle size={40} className="text-brand-border mx-auto" />
//             <p className="mt-3 text-brand-muted text-sm">No conversations yet. Click to get started.</p>
//             <p className="text-brand-muted text-xs mt-1">Support will reach out when you apply.</p>
//           </div>
//         ) : (
//           <div className="space-y-2">
//             {threads.map((t) => (
//               <Link key={t.id} href={`/chat/${t.id}`} className="block rounded-2xl bg-white border border-brand-border p-4 hover:border-brand-secondary transition-colors">
//                 <div className="flex items-center justify-between">
//                   <div className="font-medium text-brand-primary text-sm">{t.title || "Conversation"}</div>
//                   <span className="text-xs text-brand-muted">{t.messages?.[0] && new Date(t.messages[0].createdAt).toLocaleDateString()}</span>
//                 </div>
//                 <div className="text-sm text-brand-muted truncate mt-1">{t.messages?.[0]?.body || "No messages yet"}</div>
//               </Link>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
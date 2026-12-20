"use client";
import { getUser, clearAuth } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Logo } from "./Logo";

export function TopBar({ title }: { title?: string }) {
  const user = getUser();
  const router = useRouter();

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-brand-border">
      <div className="relative w-full px-4 md:px-8 h-14 flex items-center">
        <Logo size="md" />

        <div className="absolute left-1/2 -translate-x-1/2 hidden sm:block">
          {title && (
            <span className="text-sm font-medium text-brand-primary">{title}</span>
          )}
        </div>

        <div className="ml-auto flex items-center gap-3">
          <span className="text-xs text-brand-muted hidden sm:inline">
            {user?.firstName}
          </span>
          <button
            onClick={() => {
              clearAuth();
              router.replace("/login");
            }}
            className="text-brand-muted hover:text-brand-primary"
            aria-label="Log out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}



































// "use client";
// import { getUser, clearAuth } from "@/lib/auth";
// import { useRouter } from "next/navigation";
// import { LogOut } from "lucide-react";
// import { Logo } from "./Logo";

// export function TopBar({ title }: { title?: string }) {
//   const user = getUser();
//   const router = useRouter();
//   return (
//     <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-brand-border">
//       <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
//         <Logo size="sm" showWord={false} />
//         <div className="flex items-center gap-3">
//           {title && (
//             <span className="text-sm font-medium text-brand-primary">{title}</span>
//           )}
//           <span className="text-xs text-brand-muted hidden sm:inline">{user?.firstName}</span>
//           <button
//             onClick={() => { clearAuth(); router.replace("/login"); }}
//             className="text-brand-muted hover:text-brand-primary"
//             aria-label="Log out"
//           >
//             <LogOut size={18} />
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// }


























// "use client";
// import { getUser, clearAuth } from "@/lib/auth";
// import { useRouter } from "next/navigation";
// import { LogOut } from "lucide-react";
// import { Logo } from "./Logo";

// export function TopBar({ title }: { title: string }) {
//   const user = getUser();
//   const router = useRouter();
//   return (
//     <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-brand-border">
//       <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           <Logo size="sm" showWord={false} />
//           <h1 className="font-display text-lg font-semibold text-brand-primary">{title}</h1>
//         </div>
//         <div className="flex items-center gap-3">
//           <span className="text-xs text-brand-muted hidden sm:inline">{user?.firstName}</span>
//           <button
//             onClick={() => { clearAuth(); router.replace("/login"); }}
//             className="text-brand-muted hover:text-brand-primary"
//             aria-label="Log out"
//           >
//             <LogOut size={18} />
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// }
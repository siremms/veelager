"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, MessageCircle, Users, User } from "lucide-react";
import { clsx } from "clsx";

const NAV = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/listings", label: "Search", icon: Search },
  { href: "/community", label: "Community", icon: Users },
  { href: "/chat", label: "Chats", icon: MessageCircle },
  { href: "/profile", label: "Profile", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-brand-border pb-safe md:hidden z-40">
      <div className="grid grid-cols-5">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex flex-col items-center justify-center py-2 text-xs transition-colors",
                active ? "text-brand-secondary" : "text-brand-muted"
              )}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 2} />
              <span className="mt-0.5">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
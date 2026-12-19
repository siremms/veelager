import { clsx } from "clsx";

const COLORS: Record<string, string> = {
  PENDING: "bg-brand-highlight/20 text-brand-primary",
  UNDER_REVIEW: "bg-brand-highlight/30 text-brand-primary",
  APPROVED: "bg-green-100 text-green-800",
  REJECTED: "bg-red-100 text-red-800",
  WAITLISTED: "bg-brand-surface text-brand-muted",
  ACTIVE: "bg-green-100 text-green-800",
  SUCCESS: "bg-green-100 text-green-800",
  FAILED: "bg-red-100 text-red-800",
  VACANT: "bg-green-100 text-green-800",
  OCCUPIED: "bg-brand-primary/10 text-brand-primary",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={clsx("px-2.5 py-1 rounded-full text-xs font-medium", COLORS[status] || "bg-brand-surface text-brand-muted")}>
      {status.replace("_", " ").toLowerCase()}
    </span>
  );
}
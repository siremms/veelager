import { clsx } from "clsx";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
};

export function BrandButton({ variant = "primary", size = "md", className, ...rest }: Props) {
  return (
    <button
      {...rest}
      className={clsx(
        "rounded-full font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2",
        size === "sm" && "px-4 py-2 text-sm",
        size === "md" && "px-5 py-2.5 text-sm",
        size === "lg" && "px-6 py-3 text-base",
        variant === "primary" && "bg-brand-primary text-white hover:bg-brand-accent active:scale-[0.98]",
        variant === "secondary" && "bg-brand-secondary text-white hover:bg-brand-accent active:scale-[0.98]",
        variant === "outline" && "border border-brand-border bg-white text-brand-primary hover:border-brand-secondary",
        variant === "ghost" && "text-brand-primary hover:bg-brand-surface",
        className
      )}
    />
  );
}
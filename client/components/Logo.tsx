import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  size?: "sm" | "md";
  variant?: "dark" | "light";
  showWord?: boolean;
  href?: string | null;
};

export function Logo({
  size = "md",
  variant = "dark",
  showWord = true,
  href = "/",
}: LogoProps) {
  const imageClassName = variant === "light" ? "brightness-0 invert" : "";
  const logo = showWord ? (
    <Image
      src="/logo.png"
      alt="Veelagers"
      width={2048}
      height={512}
      className={`${size === "md" ? "h-10" : "h-8"} w-auto ${imageClassName}`}
      priority
    />
  ) : (
    <span
      className={`relative block overflow-hidden ${size === "md" ? "h-10 w-10" : "h-8 w-8"}`}
      aria-label="Veelagers"
    >
      <Image
        src="/logo.png"
        alt=""
        width={2048}
        height={512}
        className={`absolute right-0 top-0 h-full w-auto max-w-none ${imageClassName}`}
      />
    </span>
  );

  return href ? <Link href={href}>{logo}</Link> : logo;
}
import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "whatsapp" | "outline" | "outlineLight" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-mauve focus-visible:ring-offset-2";

const variants: Record<Variant, string> = {
  primary:
    "bg-wine text-cream shadow-soft hover:bg-mauve hover:-translate-y-0.5",
  whatsapp:
    "bg-[#25D366] text-white shadow-soft hover:brightness-105 hover:-translate-y-0.5",
  outline:
    "border border-wine/30 text-wine hover:bg-wine hover:text-cream",
  outlineLight:
    "border border-cream/40 text-cream hover:bg-cream hover:text-wine",
  ghost: "text-wine hover:bg-nude",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

type Props = {
  children: ReactNode;
  href: string;
  variant?: Variant;
  size?: Size;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  external,
  className = "",
  ariaLabel,
}: Props) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

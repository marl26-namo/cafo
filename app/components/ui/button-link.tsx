import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "solid" | "outline" | "light" | "ghost-light";

const variants: Record<Variant, string> = {
  solid: "bg-brand text-white hover:bg-brand-deep",
  outline: "border border-ink/60 text-ink hover:border-brand hover:text-brand",
  light: "bg-white text-ink hover:bg-mist",
  "ghost-light": "border border-white/70 text-white hover:bg-white hover:text-ink",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
};

export default function ButtonLink({
  href,
  children,
  variant = "outline",
  arrow = true,
  className = "",
}: Props) {
  const classes = `group inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[15px] font-semibold leading-none transition-colors ${variants[variant]} ${className}`;

  const content = (
    <>
      {children}
      {arrow && (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
        </svg>
      )}
    </>
  );

  if (/^(mailto:|https?:)/.test(href)) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

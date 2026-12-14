import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "../utils/cn";
import { Icon } from "./Icon";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      node.setAttribute("data-visible", "true");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            node.setAttribute("data-visible", "true");
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "light",
  dot = false,
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "eyebrow",
        tone === "dark" && "eyebrow-dark",
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            "inline-block size-1.5 rounded-full",
            tone === "dark" ? "bg-lime" : "bg-clay"
          )}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}

export function BrandMark({
  size = 34,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex flex-none items-center justify-center rounded-[10px] bg-forest text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]",
        className
      )}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        width={size * 0.62}
        height={size * 0.62}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.35}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3.5 18.5V6.2c0-.4.3-.7.7-.7h5.4c1.7 0 2.4.9 2.4 2.1v10.9" />
        <path d="M20.5 18.5V6.2c0-.4-.3-.7-.7-.7h-5.4c-1.7 0-2.4.9-2.4 2.1v10.9" />
        <path d="M2 19.2h20" />
        <path d="M6 9h3M15 9h3M6 12h3M15 12h3" strokeWidth={1.1} />
      </svg>
    </span>
  );
}

export function Wordmark({
  tone = "dark",
  size = 34,
}: {
  tone?: "dark" | "light";
  size?: number;
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark size={size} />
      <span
        className={cn(
          "font-display text-[1.7rem] leading-none tracking-[-0.02em]",
          tone === "light" ? "text-paper" : "text-ink"
        )}
      >
        stacks<span className="text-clay">.</span>
      </span>
    </span>
  );
}

export function Stars({
  className,
  count = 5,
}: {
  className?: string;
  count?: number;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-0.5 text-clay", className)}
      role="img"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, index) => (
        <Icon key={index} name="star" size={13} />
      ))}
    </span>
  );
}

const avatarTones = [
  "bg-[#dceab8] text-[#33471f]",
  "bg-[#f1dcd0] text-[#7c3b22]",
  "bg-[#d8e2ea] text-[#26414f]",
  "bg-[#e8dfc9] text-[#5a4a24]",
  "bg-[#dfe0d6] text-[#3f4a3b]",
];

export function Avatar({
  initials,
  index = 0,
  className,
  size = "md",
}: {
  initials: string;
  index?: number;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "size-8 text-[10px]",
    md: "size-10 text-[11px]",
    lg: "size-12 text-xs",
  };

  return (
    <span
      className={cn(
        "inline-flex flex-none items-center justify-center rounded-full font-semibold tracking-wide ring-2 ring-cream",
        avatarTones[index % avatarTones.length],
        sizes[size],
        className
      )}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

export function ArrowLink({
  href,
  children,
  tone = "light",
  className,
}: {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 text-sm font-semibold transition-colors",
        tone === "dark"
          ? "text-lime hover:text-white"
          : "text-forest hover:text-clay",
        className
      )}
    >
      <span className="border-b border-current/30 pb-0.5">{children}</span>
      <Icon
        name="arrow-right"
        size={15}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </a>
  );
}

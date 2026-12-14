import { useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { Icon } from "./Icon";
import { Wordmark } from "./ui";

const links = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "For faculty", href: "#why" },
  { label: "Stories", href: "#stories" },
  { label: "Pricing", href: "#pricing" },
];

const sectionIds = ["product", "features", "why", "stories", "pricing"];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 12);
      setProgress(max > 0 ? Math.min(scrollTop / max, 1) : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");

    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-500",
        scrolled
          ? "border-b border-line/80 bg-paper/85 shadow-[0_10px_30px_-24px_rgba(19,37,29,0.4)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="wrap flex h-[68px] items-center justify-between gap-6 lg:h-[80px]">
        <a
          href="#top"
          className="rounded-lg"
          aria-label="Stacks — return to top"
        >
          <Wordmark size={32} />
        </a>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-current={activeSection === link.href ? "true" : undefined}
                  className={cn(
                    "group relative inline-flex items-center rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors hover:text-ink",
                    activeSection === link.href ? "text-forest" : "text-ink/70"
                  )}
                >
                  {link.label}
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-px origin-left scale-x-0 bg-forest/40 transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <a
            href="#demo"
            className="hidden rounded-full px-3.5 py-2 text-[13.5px] font-medium text-ink/70 transition-colors hover:text-ink lg:inline-flex"
          >
            Sign in
          </a>
          <a href="#demo" className="btn btn-primary !px-5 !py-2.5 !text-[13.5px]">
            Book a demo
            <Icon name="arrow-right" size={15} />
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-11 items-center justify-center rounded-full border border-forest/15 bg-cream/60 text-forest backdrop-blur transition-colors hover:bg-cream lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          <Icon name={open ? "close" : "menu"} size={20} />
        </button>
      </div>

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 h-[2px] origin-left bg-lime-deep transition-opacity duration-500",
          scrolled ? "opacity-100" : "opacity-0"
        )}
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 top-[68px] z-40 bg-forest-deep/25 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />

      <div
        id="mobile-navigation"
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-68px)] origin-top overflow-y-auto border-b border-line bg-paper shadow-[0_30px_60px_-30px_rgba(19,37,29,0.4)] backdrop-blur-2xl transition-all duration-300 lg:hidden",
          open
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-3 opacity-0"
        )}
      >
        <nav aria-label="Mobile navigation" className="wrap py-5">
          <ul className="flex flex-col">
            {links.map((link, index) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line/70 py-3.5 text-[17px] font-medium text-ink transition-colors hover:text-clay"
                >
                  {link.label}
                  <span className="text-[11px] font-normal tabular-nums text-moss/60">
                    0{index + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-2.5">
            <a
              href="#demo"
              onClick={() => setOpen(false)}
              className="btn btn-primary w-full"
            >
              Book a campus demo
              <Icon name="arrow-right" size={16} />
            </a>
            <a
              href="mailto:hello@stacks.education"
              onClick={() => setOpen(false)}
              className="btn btn-ghost w-full"
            >
              Request a pilot
            </a>
          </div>
          <p className="mt-5 flex items-center gap-2 text-xs text-moss">
            <span className="size-1.5 rounded-full bg-lime-deep" aria-hidden="true" />
            Currently onboarding campuses for Spring 2027
          </p>
        </nav>
      </div>
    </header>
  );
}

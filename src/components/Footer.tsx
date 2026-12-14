import { Icon } from "./Icon";
import { Wordmark } from "./ui";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "#product" },
      { label: "Reading lists", href: "#product" },
      { label: "Access intelligence", href: "#product" },
      { label: "Research companion", href: "#product" },
      { label: "Analytics", href: "#product" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "For librarians", href: "#why" },
      { label: "For faculty", href: "#why" },
      { label: "For students", href: "#stories" },
      { label: "For consortia", href: "#pricing" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Impact report", href: "#stories" },
      { label: "Security & privacy", href: "#faq" },
      { label: "Accessibility (VPAT)", href: "#features" },
      { label: "Help centre", href: "#faq" },
      { label: "Product changelog", href: "#product" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Stacks", href: "#why" },
      { label: "Careers", href: "#demo", badge: "Hiring" },
      { label: "Press kit", href: "#demo" },
      { label: "Contact", href: "#demo" },
      { label: "Partner programme", href: "#demo" },
    ],
  },
];

const socials = [
  {
    label: "Stacks on LinkedIn",
    href: "https://www.linkedin.com",
    icon: (
      <path d="M5.5 8.5v10M5.5 5.2v.1M10.5 18.5v-5.7c0-2.2 4.5-2.7 4.5.6v5.1M10.5 9.5v9" strokeLinecap="round" />
    ),
  },
  {
    label: "Stacks on X",
    href: "https://x.com",
    icon: <path d="m5 5 14 14M19 5 5 19" strokeLinecap="round" />,
  },
  {
    label: "Stacks on YouTube",
    href: "https://www.youtube.com",
    icon: (
      <>
        <rect x="3" y="6.5" width="18" height="11" rx="3" />
        <path d="m10.5 9.8 4 2.2-4 2.2V9.8Z" fill="currentColor" stroke="none" />
      </>
    ),
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-deep text-paper">
      <div
        className="pointer-events-none absolute -right-40 -top-40 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(220,234,184,0.12),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="wrap relative z-10">
        <div className="grid gap-10 py-14 lg:grid-cols-[1.15fr_2fr] lg:gap-16 lg:py-16">
          <div>
            <a href="#top" className="inline-flex rounded-lg" aria-label="Stacks — return to top">
              <Wordmark size={32} tone="light" />
            </a>
            <p className="mt-4 max-w-[19rem] text-[12.5px] leading-[1.7] text-sage/80">
              The academic library, reimagined for the way campuses teach, study
              and share knowledge today.
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {["SOC 2 Type II", "WCAG 2.2 AA", "FERPA aligned"].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 text-[8.5px] font-medium text-sage/80"
                >
                  <Icon name="shield" size={8} className="text-lime/80" />
                  {badge}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="grid size-8 place-items-center rounded-full border border-white/12 text-sage/80 transition-colors hover:border-lime/40 hover:bg-white/[0.06] hover:text-lime"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.6}
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>

            <a
              href="mailto:hello@stacks.education"
              className="mt-6 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-paper/85 transition-colors hover:text-lime"
            >
              <Icon name="mail" size={12} />
              hello@stacks.education
            </a>
          </div>

          <nav aria-label="Footer navigation">
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
              {columns.map((column) => (
                <div key={column.title}>
                  <h2 className="text-[9px] font-semibold uppercase tracking-[0.18em] text-sage/55">
                    {column.title}
                  </h2>
                  <ul className="mt-3.5 space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="group inline-flex items-center gap-1.5 text-[11.5px] text-paper/75 transition-colors hover:text-lime"
                        >
                          {link.label}
                          {"badge" in link && link.badge && (
                            <span className="rounded-full bg-lime/15 px-1.5 py-0.5 text-[7.5px] font-semibold uppercase tracking-[0.05em] text-lime">
                              {link.badge}
                            </span>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-5 text-[10px] text-sage/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Stacks Learning, Inc. Built for higher education.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="flex items-center gap-1.5 text-sage/80">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime/50" />
                <span className="relative inline-flex size-1.5 rounded-full bg-lime" />
              </span>
              All systems operational
            </span>
            {[
              { label: "Privacy", href: "#faq" },
              { label: "Terms", href: "#faq" },
              { label: "Accessibility", href: "#features" },
              { label: "Cookies", href: "#faq" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-paper"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative -mb-[6vw] select-none overflow-hidden" aria-hidden="true">
        <span className="block translate-y-[24%] whitespace-nowrap text-center font-display text-[25vw] leading-[0.8] tracking-[-0.04em] text-paper/[0.05]">
          stacks.
        </span>
      </div>
    </footer>
  );
}

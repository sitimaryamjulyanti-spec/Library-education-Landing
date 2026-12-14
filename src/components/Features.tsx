import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { ArrowLink, Eyebrow, Reveal } from "./ui";
import { cn } from "../utils/cn";

function CardShell({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={cn("h-full", className)}>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-cream p-6 transition-all duration-500 hover:-translate-y-1 hover:border-sage/80 hover:shadow-[0_28px_60px_-38px_rgba(19,37,29,0.45)] sm:p-7">
        {children}
      </article>
    </Reveal>
  );
}

function CardHeader({
  icon,
  label,
  tone = "light",
}: {
  icon: IconName;
  label: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span
        className={cn(
          "grid size-10 place-items-center rounded-xl border",
          tone === "dark"
            ? "border-lime/25 bg-lime/15 text-lime"
            : "border-forest/10 bg-sage-soft/70 text-forest"
        )}
      >
        <Icon name={icon} size={19} />
      </span>
      <span
        className={cn(
          "text-[9.5px] font-semibold uppercase tracking-[0.16em]",
          tone === "dark" ? "text-sage/70" : "text-moss/60"
        )}
      >
        {label}
      </span>
    </div>
  );
}

const readingRows = [
  {
    title: "Governing the Commons",
    meta: "Elinor Ostrom",
    status: "Available",
    tone: "bg-[linear-gradient(145deg,#2e654c,#133226)]",
  },
  {
    title: "The Politics of Climate",
    meta: "Dryzek · 3rd ed.",
    status: "Available",
    tone: "bg-[linear-gradient(145deg,#c97350,#8a4027)]",
  },
  {
    title: "Environmental Ethics",
    meta: "Light · 2nd ed.",
    status: "2 left",
    tone: "bg-[linear-gradient(145deg,#d9c8a3,#9d8a62)]",
  },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-heading" className="relative py-20 lg:py-28">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16">
          <Reveal>
            <Eyebrow dot>Built for campus life</Eyebrow>
            <h2
              id="features-heading"
              className="mt-4 max-w-[38rem] font-display text-[2.4rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[3rem] lg:text-[3.4rem]"
            >
              Everything the reading list needs.{" "}
              <span className="italic text-clay">Nothing it doesn&apos;t.</span>
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:pb-1.5">
            <p className="max-w-[26rem] text-[15px] leading-[1.7] text-moss">
              One quietly powerful platform for course readings, access, research
              and reporting — designed with librarians, not just for them.
            </p>
            <ArrowLink href="#product" className="mt-4">
              See it in action
            </ArrowLink>
          </Reveal>
        </div>

        <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-5">
          <CardShell className="lg:col-span-5" delay={0}>
            <CardHeader icon="bookmarks" label="Reading lists" />
            <h3 className="mt-5 text-[19px] font-semibold leading-snug tracking-[-0.02em] text-ink">
              Every syllabus, ready before day one.
            </h3>
            <p className="mt-2.5 max-w-[24rem] text-[14px] leading-[1.65] text-moss">
              Build, reuse and publish reading lists in minutes. Stacks checks
              availability and syncs straight to Canvas, Moodle or Blackboard.
            </p>

            <div className="mt-auto pt-6">
              <div className="rounded-xl border border-line bg-white/75 p-2 shadow-[0_12px_28px_-24px_rgba(19,37,29,0.5)]">
                <div className="flex items-center justify-between px-1 pb-1.5">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-moss">
                    Env. Politics 301
                  </span>
                  <span className="flex items-center gap-1 text-[8.5px] font-medium text-moss">
                    <span className="size-1.5 rounded-full bg-[#6d8b57]" aria-hidden="true" />
                    LMS synced
                  </span>
                </div>
                <ul className="space-y-1">
                  {readingRows.map((row) => (
                    <li
                      key={row.title}
                      className="flex items-center gap-2 rounded-lg border border-line/70 bg-cream/80 p-1.5"
                    >
                      <span
                        className={`relative h-8 w-6 flex-none overflow-hidden rounded-[3px] ${row.tone}`}
                        aria-hidden="true"
                      >
                        <span className="absolute inset-y-0 left-0.5 w-px bg-white/25" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[9.5px] font-semibold text-ink">
                          {row.title}
                        </span>
                        <span className="block truncate text-[8px] text-moss">
                          {row.meta}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "flex-none rounded-full px-1.5 py-0.5 text-[7.5px] font-medium",
                          row.status === "Available"
                            ? "bg-sage-soft text-[#3d5434]"
                            : "bg-clay-soft text-[#7a3c25]"
                        )}
                      >
                        {row.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardShell>

          <CardShell className="lg:col-span-4" delay={80}>
            <CardHeader icon="shield" label="Access intelligence" />
            <h3 className="mt-5 text-[19px] font-semibold leading-snug tracking-[-0.02em] text-ink">
              No more surprise <span className="italic">paywalls.</span>
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.65] text-moss">
              Know what&apos;s licensed, what&apos;s short and what to buy — before
              a student hits a dead end.
            </p>

            <div className="mt-5 rounded-xl border border-line bg-paper/70 px-2.5 py-2">
              <div className="flex items-center justify-between text-[8px] font-medium text-moss">
                <span>Required titles covered</span>
                <span className="font-semibold text-ink">98%</span>
              </div>
              <div className="mt-1 h-1 overflow-hidden rounded-full bg-line">
                <div className="h-full w-[98%] rounded-full bg-forest" />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[7px] text-moss">
                <span>E-books · 100%</span>
                <span>Print · 82%</span>
                <span>Journals · 100%</span>
              </div>
            </div>

            <div className="mt-auto space-y-2 pt-4">
              <div className="flex items-center gap-2 rounded-xl border border-line bg-white/80 p-2.5">
                <span className="grid size-7 flex-none place-items-center rounded-md bg-sage-soft text-forest">
                  <Icon name="check-small" size={13} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[9.5px] font-semibold text-ink">
                    Journal of Environmental Policy
                  </p>
                  <p className="text-[8px] text-moss">Unlimited digital access</p>
                </div>
                <span className="rounded-full bg-sage-soft px-1.5 py-0.5 text-[7.5px] font-medium text-[#3d5434]">
                  Covered
                </span>
              </div>
              <div className="ml-5 flex items-center gap-2 rounded-xl border border-clay/25 bg-clay-soft/55 p-2.5">
                <span className="grid size-7 flex-none place-items-center rounded-md bg-white/70 text-clay">
                  <Icon name="alert" size={13} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[9.5px] font-semibold text-ink">
                    Print shortage predicted
                  </p>
                  <p className="text-[8px] text-[#7a3c25]">Suggest 4 additional copies</p>
                </div>
              </div>
            </div>
          </CardShell>

          <div className="h-full lg:col-span-3">
            <Reveal delay={160} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-forest-deep bg-forest p-6 text-paper shadow-[0_20px_50px_-32px_rgba(10,29,22,0.9)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_32px_60px_-28px_rgba(10,29,22,0.8)] sm:p-7">
                <div
                  className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-[radial-gradient(circle,rgba(220,234,184,0.28),transparent_70%)]"
                  aria-hidden="true"
                />
                <CardHeader icon="sparkles" label="AI help" tone="dark" />
                <h3 className="mt-5 text-[19px] font-semibold leading-snug tracking-[-0.02em]">
                  Answers with sources. Not guesses.
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-sage/90">
                  A librarian-trained assistant searches only your licensed
                  collection and cites every source.
                </p>
                <div className="mt-auto pt-6">
                  <div className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5">
                    <p className="text-[9px] leading-relaxed text-paper/75">
                      &ldquo;What&apos;s the strongest critique of Ostrom&apos;s
                      commons framework?&rdquo;
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {["Saunders, 2014", "Cox, 2021"].map((source) => (
                        <span
                          key={source}
                          className="inline-flex items-center gap-1 rounded-full bg-lime/15 px-1.5 py-0.5 text-[7.5px] font-medium text-lime"
                        >
                          <Icon name="link" size={8} />
                          {source}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>

          <CardShell className="lg:col-span-3" delay={220}>
            <CardHeader icon="search" label="Discovery" />
            <h3 className="mt-5 text-[19px] font-semibold leading-snug tracking-[-0.02em] text-ink">
              One search. <span className="italic">Every</span> database.
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.65] text-moss">
              Books, journals, media and open access, blended into one fast,
              forgiving result.
            </p>
            <div className="mt-auto pt-6">
              <div className="flex items-center gap-2 rounded-lg border border-line bg-white/80 px-2.5 py-2 text-[9px] text-moss shadow-sm">
                <Icon name="search" size={11} />
                <span className="flex-1">climate governance</span>
                <span className="rounded border border-line bg-paper px-1 py-0.5 text-[7px]">
                  ⌘K
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {["JSTOR", "EBSCO", "ProQuest", "+18 more"].map((db) => (
                  <span
                    key={db}
                    className="rounded-full border border-line bg-paper px-1.5 py-0.5 text-[7.5px] font-medium text-moss"
                  >
                    {db}
                  </span>
                ))}
              </div>
            </div>
          </CardShell>

          <CardShell className="lg:col-span-5" delay={120}>
            <CardHeader icon="accessibility" label="Accessibility" />
            <h3 className="mt-5 text-[19px] font-semibold leading-snug tracking-[-0.02em] text-ink">
              Built for every learner, <span className="italic">by default.</span>
            </h3>
            <p className="mt-2.5 max-w-[25rem] text-[14px] leading-[1.65] text-moss">
              Screen-reader-first design, full keyboard navigation and alternative
              formats — not an afterthought, not an add-on.
            </p>
            <div className="mt-auto grid gap-2 pt-6 sm:grid-cols-2">
              <div className="space-y-1.5">
                {["Alt formats in one click", "Keyboard-first navigation"].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-1.5 rounded-lg border border-line bg-white/70 px-2 py-1.5 text-[8.5px] font-medium text-ink"
                  >
                    <Icon name="check-small" size={10} className="text-[#5e7a4c]" />
                    {item}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-forest/15 bg-sage-soft/70 px-2.5 py-2">
                <div>
                  <p className="text-[8px] font-semibold uppercase tracking-[0.1em] text-[#4b6142]">
                    Standard
                  </p>
                  <p className="text-[11px] font-semibold text-forest">WCAG 2.2 AA</p>
                </div>
                <span className="grid size-7 place-items-center rounded-full bg-forest text-lime">
                  <Icon name="accessibility" size={14} />
                </span>
              </div>
            </div>
          </CardShell>

          <CardShell className="lg:col-span-4" delay={180}>
            <CardHeader icon="chart" label="Decision support" />
            <h3 className="mt-5 text-[19px] font-semibold leading-snug tracking-[-0.02em] text-ink">
              Usage that earns its keep.
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.65] text-moss">
              Engagement by course, format and department. Renew with evidence,
              not guesswork.
            </p>
            <div className="mt-auto pt-6">
              <div className="rounded-xl border border-line bg-white/75 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[8.5px] font-semibold uppercase tracking-[0.1em] text-moss">
                    Resource engagement
                  </span>
                  <span className="flex items-center gap-0.5 rounded-full bg-sage-soft px-1.5 py-0.5 text-[8px] font-semibold text-[#3d5434]">
                    <Icon name="arrow-up-right" size={8} />
                    31%
                  </span>
                </div>
                <div className="mt-3 flex h-12 items-end gap-1" aria-hidden="true">
                  {[34, 48, 40, 62, 54, 76, 68, 92].map((height, index) => (
                    <span
                      key={index}
                      className={cn(
                        "flex-1 rounded-t-[2px] transition-all duration-500 group-hover:opacity-100",
                        index === 7 ? "bg-forest" : "bg-sage/60"
                      )}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </CardShell>
        </div>
      </div>
    </section>
  );
}

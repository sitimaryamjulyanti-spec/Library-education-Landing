import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { Icon, type IconName } from "./Icon";
import { ArrowLink, Avatar, Eyebrow, Reveal } from "./ui";

function MockWindow({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-[24px] border border-white/15 bg-white/[0.07] p-1.5 shadow-[0_45px_90px_-45px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:p-2">
      <div className="overflow-hidden rounded-[18px] border border-line bg-cream text-ink">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-white/70 px-3 py-2">
          <div className="flex items-center gap-1" aria-hidden="true">
            {["bg-[#d9b3a2]", "bg-[#d9d0a8]", "bg-[#b8c9ae]"].map((tone) => (
              <span key={tone} className={cn("size-1.5 rounded-full", tone)} />
            ))}
          </div>
          <span className="flex min-w-0 items-center gap-1 rounded-full border border-line bg-paper px-2 py-0.5 text-[8px] text-moss">
            <Icon name="lock" size={7} />
            <span className="truncate">stacks.education/{slug}</span>
          </span>
          <Avatar initials="AO" index={1} size="sm" className="!size-5 !text-[7px] !ring-1 !ring-white" />
        </div>
        {children}
      </div>
    </div>
  );
}

function ReadingMock() {
  const rows = [
    {
      title: "Governing the Commons",
      meta: "Ostrom, E. · Cambridge · 1990",
      tone: "bg-[linear-gradient(145deg,#2e654c,#133226)]",
      badge: "E-book",
      status: "Unlimited",
      statusTone: "bg-sage-soft text-[#3d5434]",
    },
    {
      title: "The Politics of Climate Change",
      meta: "Dryzek, J. · Oxford · 2013",
      tone: "bg-[linear-gradient(145deg,#c97350,#8a4027)]",
      badge: "Print",
      status: "12 copies",
      statusTone: "bg-sage-soft text-[#3d5434]",
    },
    {
      title: "Environmental Ethics",
      meta: "Light, A. · Wiley · 2021",
      tone: "bg-[linear-gradient(145deg,#d9c8a3,#9d8a62)]",
      badge: "Print",
      status: "2 left",
      statusTone: "bg-clay-soft text-[#7a3c25]",
    },
  ];

  return (
    <MockWindow slug="courses/env-301">
      <div className="p-3.5 sm:p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-moss">
              Fall 2026 · 24 students
            </p>
            <h4 className="mt-0.5 text-[14px] font-semibold tracking-tight text-ink">
              Environmental Politics 301
            </h4>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-forest px-2 py-1 text-[8px] font-semibold text-paper">
            <Icon name="check-small" size={8} className="text-lime" />
            Published
          </span>
        </div>

        <div className="mt-3 flex items-center gap-3 rounded-lg border border-line bg-paper/70 px-2.5 py-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between text-[8px] font-medium text-moss">
              <span>Availability checked</span>
              <span className="text-ink">91%</span>
            </div>
            <div className="mt-1 h-1 overflow-hidden rounded-full bg-line">
              <div className="h-full w-[91%] rounded-full bg-forest" />
            </div>
          </div>
          <span className="hidden flex-none items-center gap-1 text-[8px] font-medium text-moss xs:flex">
            <Icon name="link" size={8} />
            Canvas synced
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <p className="text-[8.5px] font-semibold uppercase tracking-[0.12em] text-moss">
            Week 4 · Institutions &amp; commons
          </p>
          <span className="text-[8px] font-medium text-moss">3 of 7</span>
        </div>

        <ul className="mt-1.5 space-y-1.5">
          {rows.map((row) => (
            <li
              key={row.title}
              className="flex items-center gap-2.5 rounded-lg border border-line/80 bg-white/75 p-2 transition-colors hover:border-sage"
            >
              <span className="flex flex-none gap-0.5" aria-hidden="true">
                {[0, 1, 2].map((line) => (
                  <span
                    key={line}
                    className="mt-1 flex h-1 w-0.5 flex-col gap-1 text-moss/40"
                  >
                    <span className="size-0.5 rounded-full bg-current" />
                    <span className="size-0.5 rounded-full bg-current" />
                    <span className="size-0.5 rounded-full bg-current" />
                  </span>
                ))}
              </span>
              <span
                className={cn(
                  "relative h-9 w-7 flex-none overflow-hidden rounded-[3px] shadow-sm",
                  row.tone
                )}
                aria-hidden="true"
              >
                <span className="absolute inset-y-0 left-1 w-px bg-white/30" />
                <span className="absolute bottom-1 left-1.5 right-1.5 h-px bg-white/40" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[9.5px] font-semibold text-ink">
                  {row.title}
                </span>
                <span className="block truncate text-[7.5px] text-moss">{row.meta}</span>
              </span>
              <span className="hidden rounded border border-line bg-paper px-1 py-0.5 text-[7px] font-medium text-moss xs:block">
                {row.badge}
              </span>
              <span
                className={cn(
                  "flex-none rounded-full px-1.5 py-0.5 text-[7px] font-medium",
                  row.statusTone
                )}
              >
                {row.status}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-2.5 flex items-center justify-between rounded-lg border border-dashed border-line px-2.5 py-2">
          <span className="flex items-center gap-1.5 text-[8px] text-moss">
            <Icon name="sparkles" size={9} className="text-clay" />
            Maya added 3 licensed alternatives
          </span>
          <span className="rounded-full bg-sage-soft px-1.5 py-0.5 text-[7px] font-semibold text-[#3d5434]">
            Review
          </span>
        </div>
      </div>
    </MockWindow>
  );
}

function AccessMock() {
  const titles = [
    { name: "Governing the Commons", type: "E-book", coverage: "100%", status: "Covered", tone: "sage" },
    { name: "Journal of Env. Policy", type: "Journal", coverage: "100%", status: "Covered", tone: "sage" },
    { name: "The Politics of Climate", type: "Print", coverage: "42%", status: "Short", tone: "clay" },
    { name: "Environmental Ethics", type: "E-book", coverage: "78%", status: "Review", tone: "sand" },
  ];

  return (
    <MockWindow slug="access/overview">
      <div className="p-3.5 sm:p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-moss">
              Access intelligence
            </p>
            <h4 className="mt-0.5 text-[14px] font-semibold tracking-tight text-ink">
              Fall 2026 coverage
            </h4>
          </div>
          <span className="flex items-center gap-1 rounded-full border border-line bg-paper px-2 py-1 text-[8px] font-medium text-moss">
            <Icon name="calendar" size={8} />
            Term starts Sep 2
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {[
            { label: "Titles", value: "2,418" },
            { label: "Students covered", value: "98%" },
            { label: "Est. savings", value: "$4.2k" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg border border-line bg-white/75 p-2">
              <p className="text-[7px] font-medium uppercase tracking-[0.08em] text-moss">
                {stat.label}
              </p>
              <p className="mt-0.5 text-[13px] font-semibold tracking-tight text-ink">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-lg border border-line bg-white/70">
          <div className="flex items-center justify-between border-b border-line px-2.5 py-1.5">
            <span className="text-[7.5px] font-semibold uppercase tracking-[0.1em] text-moss">
              Required titles
            </span>
            <span className="text-[7.5px] text-moss">Sorted by risk</span>
          </div>
          <ul className="divide-y divide-line/70">
            {titles.map((title) => (
              <li key={title.name} className="flex items-center gap-2 px-2.5 py-1.5">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[8.5px] font-semibold text-ink">
                    {title.name}
                  </span>
                  <span className="block text-[7px] text-moss">{title.type}</span>
                </span>
                <span className="hidden h-1 w-14 overflow-hidden rounded-full bg-line xs:block">
                  <span
                    className={cn(
                      "block h-full rounded-full",
                      title.tone === "clay" ? "bg-clay" : "bg-forest"
                    )}
                    style={{ width: title.coverage }}
                  />
                </span>
                <span className="w-7 text-right text-[7px] tabular-nums text-moss">
                  {title.coverage}
                </span>
                <span
                  className={cn(
                    "w-[3.1rem] rounded-full px-1 py-0.5 text-center text-[6.5px] font-medium",
                    title.status === "Covered"
                      ? "bg-sage-soft text-[#3d5434]"
                      : title.status === "Short"
                        ? "bg-clay-soft text-[#7a3c25]"
                        : "bg-sand text-[#5f5128]"
                  )}
                >
                  {title.status}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-clay/25 bg-clay-soft/45 px-2.5 py-2">
          <Icon name="alert" size={11} className="flex-none text-clay" />
          <span className="flex-1 text-[8px] leading-tight text-[#7a3c25]">
            Two titles need attention before term starts.
          </span>
          <span className="rounded-full bg-white/80 px-1.5 py-0.5 text-[7px] font-semibold text-[#7a3c25]">
            Resolve
          </span>
        </div>
      </div>
    </MockWindow>
  );
}

function ResearchMock() {
  return (
    <MockWindow slug="research/assistant">
      <div className="p-3.5 sm:p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-moss">
              Research companion
            </p>
            <h4 className="mt-0.5 text-[14px] font-semibold tracking-tight text-ink">
              Ask anything. Get sources.
            </h4>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-sage-soft px-2 py-1 text-[7.5px] font-semibold text-[#3d5434]">
            <span className="size-1 rounded-full bg-[#5e7a4c]" aria-hidden="true" />
            Grounded in your catalogue
          </span>
        </div>

        <div className="mt-3 space-y-2">
          <div className="ml-auto max-w-[86%] rounded-xl rounded-tr-sm bg-paper px-2.5 py-2 text-[9px] leading-relaxed text-ink">
            What&apos;s the strongest critique of Ostrom&apos;s commons framework?
          </div>
          <div className="max-w-[92%] rounded-xl rounded-tl-sm bg-forest px-2.5 py-2.5 text-paper">
            <div className="flex items-center gap-1.5">
              <span className="grid size-4 place-items-center rounded-full bg-lime text-forest-deep">
                <Icon name="sparkles" size={8} />
              </span>
              <span className="text-[7.5px] font-semibold text-lime">Stacks Librarian</span>
            </div>
            <p className="mt-1.5 text-[8.5px] leading-relaxed text-paper/90">
              Saunders (2014) argues that commons theory underplays power and the
              state&apos;s role in creating the conditions for collective action...
            </p>
            <div className="mt-2 flex flex-wrap gap-1">
              {["Saunders 2014 · p.112", "Cox 2021 · ch.3"].map((source) => (
                <span
                  key={source}
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-1.5 py-0.5 text-[6.5px] text-lime"
                >
                  <Icon name="link" size={6} />
                  {source}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1.5 pl-0.5">
            <span className="text-[7px] text-moss">Checking open-access editions</span>
            <span className="flex gap-0.5" aria-hidden="true">
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className="size-1 animate-pulse rounded-full bg-moss/50"
                  style={{ animationDelay: `${dot * 180}ms` }}
                />
              ))}
            </span>
          </div>
        </div>

        <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-line bg-white/80 px-2.5 py-2">
          <Icon name="search" size={10} className="text-moss" />
          <span className="flex-1 text-[8px] text-moss/70">
            Ask about a topic, author or citation style…
          </span>
          <span className="grid size-4 place-items-center rounded-full bg-forest text-paper">
            <Icon name="arrow-right" size={8} />
          </span>
        </div>
        <p className="mt-1.5 flex items-center justify-center gap-1 text-[6.5px] text-moss">
          <Icon name="shield" size={7} />
          Every answer includes a verifiable source. Never invented citations.
        </p>
      </div>
    </MockWindow>
  );
}

function AnalyticsMock() {
  const bars = [
    { month: "Sep", value: 46 },
    { month: "Oct", value: 62 },
    { month: "Nov", value: 54 },
    { month: "Dec", value: 38 },
    { month: "Jan", value: 68 },
    { month: "Feb", value: 78 },
    { month: "Mar", value: 72 },
    { month: "Apr", value: 94 },
  ];

  return (
    <MockWindow slug="insights/faculty">
      <div className="p-3.5 sm:p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-moss">
              Library insights
            </p>
            <h4 className="mt-0.5 text-[14px] font-semibold tracking-tight text-ink">
              Faculty engagement
            </h4>
          </div>
          <span className="flex items-center gap-1 rounded-full border border-line bg-paper px-2 py-1 text-[7.5px] font-medium text-moss">
            Academic year · 2025–26
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-1.5">
          {[
            { label: "Active faculty", value: "264", change: "+18%" },
            { label: "Lists published", value: "1,092", change: "+31%" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg border border-line bg-white/75 p-2.5">
              <p className="text-[7px] font-medium uppercase tracking-[0.08em] text-moss">
                {stat.label}
              </p>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <p className="text-[15px] font-semibold tracking-tight text-ink">
                  {stat.value}
                </p>
                <span className="flex items-center text-[7px] font-semibold text-[#4d6b3f]">
                  <Icon name="arrow-up-right" size={7} />
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2.5 rounded-lg border border-line bg-white/70 p-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-semibold text-ink">
              Reading list engagement
            </span>
            <div className="flex items-center gap-2 text-[6.5px] text-moss">
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-sm bg-forest" aria-hidden="true" />
                This year
              </span>
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-sm bg-sage/50" aria-hidden="true" />
                Last year
              </span>
            </div>
          </div>
          <div className="mt-2 flex h-[4.5rem] items-end gap-1.5" aria-hidden="true">
            {bars.map((bar) => (
              <div key={bar.month} className="flex flex-1 flex-col items-center gap-0.5">
                <div className="flex h-16 w-full items-end gap-0.5">
                  <span
                    className="flex-1 rounded-t-[1.5px] bg-sage/45"
                    style={{ height: `${Math.max(bar.value - 22, 12)}%` }}
                  />
                  <span
                    className="flex-1 rounded-t-[1.5px] bg-forest"
                    style={{ height: `${bar.value}%` }}
                  />
                </div>
                <span className="text-[6px] text-moss">{bar.month}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-sage-soft/60 px-2.5 py-1.5 text-[7.5px] text-[#43583a]">
          <Icon name="sparkles" size={8} />
          Faculty who publish reading lists early see 2.3× higher engagement.
        </p>
      </div>
    </MockWindow>
  );
}

const tabs: {
  id: string;
  label: string;
  icon: IconName;
  heading: string;
  body: string;
  bullets: string[];
  stat: { value: string; label: string };
  mock: ReactNode;
}[] = [
  {
    id: "reading",
    label: "Reading lists",
    icon: "bookmarks",
    heading: "A reading list that publishes itself.",
    body: "Start from a previous term, drop in a title, and Stacks handles the rest — checking availability, formats and licences as you go.",
    bullets: [
      "Availability verified as you add each title",
      "Reuse and reorder lists in a single click",
      "Pushes straight into your existing LMS",
    ],
    stat: { value: "4 min", label: "Average time to a publish-ready list" },
    mock: <ReadingMock />,
  },
  {
    id: "access",
    label: "Access",
    icon: "shield",
    heading: "See the gaps while you can still fix them.",
    body: "A live view of coverage across every course and cohort. Spot short titles, redirect to licensed editions, and make the case for new purchases with real numbers.",
    bullets: [
      "Coverage mapped to actual enrolments",
      "Reorder suggestions before term starts",
      "Savings tracked against your budget",
    ],
    stat: { value: "98%", label: "Average required-reading coverage" },
    mock: <AccessMock />,
  },
  {
    id: "research",
    label: "Research help",
    icon: "sparkles",
    heading: "Extra library hours, without extra staff.",
    body: "Students ask in plain language. Stacks answers from your licensed collection, cites every source and hands the tricky questions to a human librarian.",
    bullets: [
      "Grounded answers with clickable citations",
      "Escalates to a librarian when needed",
      "Never invents a source or a quotation",
    ],
    stat: { value: "24/7", label: "Support without adding headcount" },
    mock: <ResearchMock />,
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: "chart",
    heading: "Proof that the library matters.",
    body: "Senior leadership wants evidence. Share board-ready reports that connect library investment to course outcomes, retention and student experience.",
    bullets: [
      "Engagement by department, course and format",
      "Licence renewals grounded in usage",
      "Export-ready reports for accreditation",
    ],
    stat: { value: "+31%", label: "Resource engagement in the first year" },
    mock: <AnalyticsMock />,
  },
];

export function Showcase() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = tabs.length - 1;
    let next = active;

    if (event.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (event.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;

    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const current = tabs[active];

  return (
    <section
      id="product"
      aria-labelledby="product-heading"
      className="grain relative overflow-hidden bg-forest-deep py-20 text-paper lg:py-28"
    >
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 top-0 size-[36rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(220,234,184,0.16),transparent_68%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 bottom-0 size-[30rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(189,98,64,0.14),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="wrap relative z-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <Reveal className="max-w-[38rem]">
            <Eyebrow tone="dark" dot>
              Inside Stacks
            </Eyebrow>
            <h2
              id="product-heading"
              className="mt-4 font-display text-[2.4rem] leading-[1.02] tracking-[-0.02em] text-paper sm:text-[3rem] lg:text-[3.4rem]"
            >
              A calmer way to run a{" "}
              <span className="italic text-lime">busy library.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-[24rem] text-[14.5px] leading-[1.7] text-sage/90">
              Four connected workspaces. One source of truth for everyone who
              teaches, studies and stewards your collection.
            </p>
            <ArrowLink href="#why" tone="dark" className="mt-4">
              See the campus impact
            </ArrowLink>
          </Reveal>
        </div>

        <Reveal delay={80} className="mt-9 lg:mt-11">
          <div
            role="tablist"
            aria-label="Stacks product areas"
            className="grid w-full grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-white/[0.045] p-1.5 sm:grid-cols-4 sm:rounded-full lg:w-fit"
          >
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={active === index}
                aria-controls={`panel-${tab.id}`}
                tabIndex={active === index ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={onKeyDown}
                className={cn(
                  "flex flex-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2.5 text-[11.5px] font-medium transition-all duration-300 sm:px-4 sm:py-2 sm:text-[12.5px]",
                  active === index
                    ? "bg-paper text-forest shadow-[0_4px_16px_-8px_rgba(0,0,0,0.5)]"
                    : "text-sage/80 hover:bg-white/[0.06] hover:text-paper"
                )}
              >
                <Icon name={tab.icon} size={14} />
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div
          role="tabpanel"
          id={`panel-${current.id}`}
          aria-labelledby={`tab-${current.id}`}
          tabIndex={0}
          className="mt-7 rounded-[28px] outline-offset-4 lg:mt-9"
        >
          <div className="grid items-center gap-8 rounded-[28px] lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            <div key={`mock-${current.id}`} className="animate-panel" aria-hidden="true">
              {current.mock}
            </div>

            <div key={`copy-${current.id}`} className="animate-panel lg:pl-2">
              <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-lime/80">
                <Icon name={current.icon} size={12} />
                {current.label}
              </span>
              <h3 className="mt-3 max-w-[25rem] font-display text-[1.85rem] leading-[1.06] tracking-[-0.01em] text-paper sm:text-[2.3rem]">
                {current.heading}
              </h3>
              <p className="mt-3 max-w-[26rem] text-[14px] leading-[1.7] text-sage/90">
                {current.body}
              </p>

              <ul className="mt-6 space-y-2.5">
                {current.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-[13px] text-paper/90">
                    <span className="mt-0.5 grid size-4 flex-none place-items-center rounded-full bg-lime/15 text-lime">
                      <Icon name="check-small" size={10} />
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                <div>
                  <span className="font-display text-[1.9rem] leading-none text-lime">
                    {current.stat.value}
                  </span>
                  <span className="mt-1 block max-w-[13rem] text-[10.5px] leading-snug text-sage/80">
                    {current.stat.label}
                  </span>
                </div>
                <span className="h-8 w-px bg-white/10" aria-hidden="true" />
                <a href="#demo" className="btn btn-light !px-4 !py-2 !text-[12px]">
                  See it with your catalogue
                  <Icon name="arrow-right" size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <Reveal delay={80}>
          <ul className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-[10.5px] text-sage/70 lg:mt-16">
            {[
              { icon: "shield" as IconName, label: "SOC 2 Type II" },
              { icon: "lock" as IconName, label: "FERPA & GDPR aligned" },
              { icon: "globe" as IconName, label: "99.9% uptime SLA" },
              { icon: "accessibility" as IconName, label: "WCAG 2.2 AA" },
            ].map((item) => (
              <li key={item.label} className="flex items-center gap-1.5">
                <Icon name={item.icon} size={12} className="text-sage/60" />
                {item.label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

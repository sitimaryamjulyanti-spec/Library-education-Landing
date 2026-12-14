import { Reveal } from "./ui";

const logos = [
  {
    name: "Northfield College",
    content: (
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.45rem] tracking-[-0.01em]">Northfield</span>
        <span className="mt-1 text-[7px] font-semibold uppercase tracking-[0.34em]">
          College
        </span>
      </span>
    ),
  },
  {
    name: "Bellamy University",
    content: (
      <span className="flex items-center gap-2">
        <span className="grid size-6 place-items-center rounded-full border-[1.5px] border-current">
          <span className="size-2 rounded-full bg-current opacity-80" />
        </span>
        <span className="text-[13px] font-semibold uppercase tracking-[0.18em]">
          Bellamy
        </span>
      </span>
    ),
  },
  {
    name: "Westgate",
    content: (
      <span className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <path d="M4 4h7v7H4zM13 13h7v7h-7z" fill="currentColor" opacity="0.9" />
          <path d="M13 4h7v7h-7zM4 13h7v7H4z" fill="currentColor" opacity="0.35" />
        </svg>
        <span className="text-[16px] font-bold tracking-[-0.04em]">WESTGATE</span>
      </span>
    ),
  },
  {
    name: "Aurora State University",
    content: (
      <span className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
          <circle cx="12" cy="12" r="4" fill="currentColor" opacity="0.85" />
          <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" />
          </g>
        </svg>
        <span className="font-display text-[1.35rem] tracking-[-0.01em]">
          Aurora State
        </span>
      </span>
    ),
  },
  {
    name: "Meridian Institute",
    content: (
      <span className="flex items-center gap-2">
        <span className="size-2.5 rotate-45 border border-current" />
        <span className="text-[12px] font-medium uppercase tracking-[0.3em]">Meridian</span>
      </span>
    ),
  },
  {
    name: "Hollis & Roe",
    content: (
      <span className="font-display text-[1.4rem] italic tracking-[-0.01em]">
        Hollis &amp; Roe
      </span>
    ),
  },
];

const stats = [
  { value: "240+", label: "Campuses across 14 countries" },
  { value: "180k", label: "Students reached each term" },
  { value: "98%", label: "Reading-list access resolved" },
  { value: "6.4 hrs", label: "Saved per lecturer, monthly" },
];

function Logos({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className={`flex flex-none items-center gap-10 pr-10 sm:gap-14 sm:pr-14${hidden ? " marquee-copy" : ""}`}
      aria-hidden={hidden || undefined}
    >
      {logos.map((logo) => (
        <li key={logo.name} aria-label={hidden ? undefined : logo.name}>
          <span className="flex items-center whitespace-nowrap text-ink/45 transition-colors duration-300 hover:text-ink">
            {logo.content}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Proof() {
  return (
    <section aria-labelledby="proof-heading" className="relative bg-cream/70 py-10 lg:py-14">
      <div className="wrap">
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:gap-8">
          <h2
            id="proof-heading"
            className="flex-none text-center text-[10.5px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-moss/80 lg:max-w-[8.5rem] lg:text-left"
          >
            Trusted by library teams at
          </h2>
          <div className="marquee-mask w-full">
            <div className="marquee-track">
              <Logos />
              <Logos hidden />
            </div>
          </div>
        </div>

        <Reveal className="mt-10 lg:mt-12">
          <dl className="grid grid-cols-2 gap-y-7 rounded-3xl border border-line bg-paper/70 px-5 py-7 backdrop-blur-sm sm:px-8 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-line">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={
                  index % 2 === 1
                    ? "pl-5 sm:pl-8 lg:pl-8 lg:pr-4"
                    : "pr-3 lg:px-8 lg:first:pl-0 lg:last:pr-0"
                }
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-[2.1rem] leading-none tracking-tight text-forest sm:text-[2.6rem]">
                    {stat.value}
                  </span>
                  <span className="mt-2 block text-[11.5px] leading-snug text-moss">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

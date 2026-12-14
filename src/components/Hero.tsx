import type { CSSProperties } from "react";
import { Icon } from "./Icon";
import { Avatar, BrandMark, Stars } from "./ui";

function BookCover({
  tone,
  className = "",
}: {
  tone: "forest" | "clay" | "sand";
  className?: string;
}) {
  const tones = {
    forest:
      "bg-[linear-gradient(145deg,#2e654c,#133226)] text-lime",
    clay: "bg-[linear-gradient(145deg,#c97350,#8a4027)] text-[#f7e7d9]",
    sand: "bg-[linear-gradient(145deg,#d9c8a3,#9d8a62)] text-[#3b3220]",
  };

  return (
    <span
      className={`relative inline-flex size-11 flex-none flex-col justify-between overflow-hidden rounded-[5px] p-1.5 shadow-[0_4px_8px_-3px_rgba(19,37,29,0.4)] ${tones[tone]} ${className}`}
      aria-hidden="true"
    >
      <span className="absolute inset-y-0 left-1 w-px bg-white/25" />
      <span className="h-px w-4 bg-current opacity-70" />
      <span className="text-[5px] font-semibold uppercase leading-[1.3] tracking-[0.06em]">
        Polity
        <br />
        Press
      </span>
    </span>
  );
}

const reading = [
  {
    title: "The Politics of Climate",
    meta: "Dryzek · 3rd edition",
    tone: "forest" as const,
    status: "Available",
    statusClass: "bg-sage-soft text-[#33502f]",
  },
  {
    title: "Governing the Commons",
    meta: "Ostrom · E-book",
    tone: "clay" as const,
    status: "Unlimited",
    statusClass: "bg-sand/80 text-moss",
  },
  {
    title: "Environmental Ethics",
    meta: "Light · 2nd edition",
    tone: "sand" as const,
    status: "2 copies left",
    statusClass: "bg-clay-soft text-[#7a3c25]",
  },
];

function HeroPreview() {
  return (
    <div
      className="relative mx-auto w-full max-w-[37rem] lg:max-w-none"
      role="img"
      aria-label="Preview of the Stacks faculty workspace showing a course reading list, access status, semester readiness and a message from a research librarian."
    >
      <div
        className="absolute -inset-6 -z-10 rounded-[42px] bg-[radial-gradient(ellipse_at_60%_30%,rgba(220,234,184,0.8),rgba(247,245,239,0)_70%)] blur-xl"
        aria-hidden="true"
      />

      <div className="relative rounded-[26px] border border-white/70 bg-cream/75 p-2 shadow-[0_45px_100px_-45px_rgba(19,37,29,0.5)] backdrop-blur-xl">
        <div className="overflow-hidden rounded-[20px] border border-line/90 bg-cream">
          {/* window chrome */}
          <div className="flex items-center justify-between gap-3 border-b border-line bg-white/55 px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <BrandMark size={21} className="!rounded-[6px]" />
              <span className="text-[11.5px] font-semibold tracking-tight text-ink">
                Stacks
              </span>
              <span className="rounded-full border border-line bg-paper px-2 py-0.5 text-[8.5px] font-medium uppercase tracking-[0.12em] text-moss">
                Faculty
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden items-center -space-x-1.5 xs:flex">
                <Avatar initials="AO" index={1} size="sm" className="!size-5 !text-[7px] !ring-1" />
                <Avatar initials="MR" index={2} size="sm" className="!size-5 !text-[7px] !ring-1" />
                <Avatar initials="JL" index={0} size="sm" className="!size-5 !text-[7px] !ring-1" />
              </div>
              <span className="grid size-6 place-items-center rounded-full border border-line text-moss">
                <Icon name="chat" size={11} />
              </span>
            </div>
          </div>

          <div className="flex">
            {/* mini sidebar */}
            <div className="hidden w-11 flex-none flex-col items-center gap-2 border-r border-line bg-paper/60 py-3.5 sm:flex">
              <span className="grid size-7 place-items-center rounded-md bg-forest text-paper">
                <Icon name="book" size={13} />
              </span>
              <span className="grid size-7 place-items-center rounded-md text-moss/70">
                <Icon name="search" size={13} />
              </span>
              <span className="grid size-7 place-items-center rounded-md text-moss/70">
                <Icon name="layers" size={13} />
              </span>
              <span className="grid size-7 place-items-center rounded-md text-moss/70">
                <Icon name="chart" size={13} />
              </span>
              <span className="mt-auto grid size-7 place-items-center rounded-md text-moss/70">
                <Icon name="calendar" size={13} />
              </span>
            </div>

            {/* main */}
            <div className="min-w-0 flex-1 p-3.5 xs:p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[8.5px] font-semibold uppercase tracking-[0.15em] text-moss">
                    Fall 2026 · Week 3
                  </p>
                  <h3 className="mt-1 text-[13px] font-semibold leading-tight tracking-tight text-ink">
                    Environmental Politics 301
                  </h3>
                  <p className="mt-0.5 text-[9.5px] text-moss">
                    24 students · Dr. A. Osei
                  </p>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-sage-soft/70 px-2 py-1 text-[8px] font-medium text-[#3d5434]">
                  <span className="size-1 rounded-full bg-[#5e7a4c]" aria-hidden="true" />
                  Live
                </span>
              </div>

              <div className="mt-3 flex items-center gap-1 border-b border-line pb-0">
                <span className="border-b-[1.5px] border-forest px-1.5 pb-1.5 text-[9.5px] font-semibold text-ink">
                  Reading list
                </span>
                <span className="px-1.5 pb-1.5 text-[9.5px] font-medium text-moss/80">
                  Resources
                </span>
                <span className="px-1.5 pb-1.5 text-[9.5px] font-medium text-moss/80">
                  Students
                </span>
              </div>

              <div className="mt-2.5 flex items-center justify-between">
                <p className="text-[8.5px] font-semibold uppercase tracking-[0.12em] text-moss">
                  Required reading · 6
                </p>
                <span className="flex items-center gap-1 text-[8px] font-medium text-moss">
                  <Icon name="check-small" size={9} className="text-[#5e7a4c]" />
                  Canvas synced
                </span>
              </div>

              <ul className="mt-1.5 space-y-1">
                {reading.map((item) => (
                  <li
                    key={item.title}
                    className="group flex items-center gap-2 rounded-lg border border-line/80 bg-white/65 p-1.5 transition-colors hover:border-sage hover:bg-white"
                  >
                    <BookCover tone={item.tone} className="!size-8 !rounded-[3px] !p-1" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[9.5px] font-semibold leading-tight text-ink">
                        {item.title}
                      </p>
                      <p className="mt-0.5 truncate text-[8px] text-moss">{item.meta}</p>
                    </div>
                    <span
                      className={`flex-none rounded-full px-1.5 py-0.5 text-[7.5px] font-medium ${item.statusClass}`}
                    >
                      {item.status}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-1.5 flex items-center justify-between rounded-lg bg-paper/80 px-2 py-1.5">
                <span className="text-[8px] font-medium text-moss">
                  + 39 more titles this term
                </span>
                <span className="flex items-center gap-0.5 text-[8px] font-semibold text-forest">
                  View list
                  <Icon name="arrow-right" size={8} />
                </span>
              </div>
            </div>

            {/* insight rail */}
            <div className="hidden w-[38%] min-w-[9.5rem] flex-none border-l border-line bg-paper/50 p-3 xl:block">
              <div className="rounded-xl border border-line bg-white/80 p-2.5 shadow-[0_8px_20px_-16px_rgba(19,37,29,0.4)]">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[8.5px] font-semibold uppercase tracking-[0.1em] text-moss">
                      Readiness
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold text-ink">
                      42 of 46 titles
                    </p>
                  </div>
                  <div
                    className="relative grid size-11 flex-none place-items-center rounded-full"
                    style={{
                      background:
                        "conic-gradient(#16382b 0 91%, #e1ded2 91% 100%)",
                    }}
                  >
                    <span className="absolute inset-[3px] grid place-items-center rounded-full bg-cream text-[9.5px] font-semibold text-ink">
                      91%
                    </span>
                  </div>
                </div>
                <div className="mt-2 space-y-1.5">
                  {[
                    { label: "Digital copies", value: "100%", width: "100%" },
                    { label: "Print on shelf", value: "82%", width: "82%" },
                  ].map((row) => (
                    <div key={row.label}>
                      <div className="flex items-center justify-between text-[7.5px] text-moss">
                        <span>{row.label}</span>
                        <span className="font-medium text-ink">{row.value}</span>
                      </div>
                      <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-line">
                        <div
                          className="h-full rounded-full bg-forest"
                          style={{ width: row.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-2.5 rounded-xl bg-forest p-2.5 text-paper shadow-[0_14px_30px_-18px_rgba(10,29,22,0.8)]">
                <div className="flex items-center gap-1.5">
                  <Avatar initials="MR" index={0} size="sm" className="!size-5 !text-[7px] !ring-forest" />
                  <div className="min-w-0">
                    <p className="truncate text-[8.5px] font-semibold leading-tight">
                      Maya R.
                    </p>
                    <p className="flex items-center gap-1 text-[7px] text-sage">
                      <span className="size-1 rounded-full bg-lime" aria-hidden="true" />
                      Research librarian
                    </p>
                  </div>
                </div>
                <p className="mt-2 rounded-lg rounded-tl-sm bg-white/10 p-1.5 text-[8px] leading-relaxed text-paper/90">
                  I found 3 licensed alternative editions for week 4. Want me to add
                  them to your list?
                </p>
                <div className="mt-1.5 flex gap-1">
                  <span className="rounded-full bg-lime px-1.5 py-0.5 text-[7px] font-semibold text-forest-deep">
                    Add all
                  </span>
                  <span className="rounded-full border border-white/20 px-1.5 py-0.5 text-[7px] font-medium text-paper/80">
                    Review
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* floating notifications */}
      <div className="glass animate-float absolute -top-6 left-8 z-20 hidden items-center gap-2 rounded-xl px-2.5 py-2 sm:flex lg:left-10">
        <span className="grid size-7 place-items-center rounded-lg bg-lime text-forest">
          <Icon name="sparkles" size={13} />
        </span>
        <span>
          <span className="block text-[9.5px] font-semibold leading-tight text-ink">
            Reading list published
          </span>
          <span className="block text-[8px] text-moss">8 days before term</span>
        </span>
      </div>

      <div
        className="glass absolute -bottom-5 right-0 z-20 hidden w-[11.5rem] rounded-xl p-2.5 sm:block lg:-right-4 animate-float-slow"
        style={{ animationDelay: "1.2s" }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-semibold uppercase tracking-[0.1em] text-moss">
            Student access
          </span>
          <span className="flex items-center gap-0.5 text-[8.5px] font-semibold text-forest">
            <Icon name="check-small" size={9} />
            98%
          </span>
        </div>
        <div className="mt-1.5 flex items-end gap-1" aria-hidden="true">
          {[38, 52, 44, 66, 58, 78, 91].map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-t-[2px] bg-forest/85"
              style={{ height: `${height * 0.3}px`, opacity: 0.45 + index * 0.08 }}
            />
          ))}
        </div>
        <p className="mt-1.5 text-[8px] leading-tight text-moss">
          Required texts found in under 90 seconds
        </p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="grain relative overflow-hidden pb-20 pt-8 sm:pt-12 lg:pb-28 lg:pt-10">
      <div
        className="pointer-events-none absolute -right-32 -top-48 size-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(220,234,184,0.85),rgba(220,234,184,0)_68%)] blur-md sm:-right-24 sm:-top-40 lg:size-[42rem]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-60 bottom-0 size-[30rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(189,98,64,0.14),rgba(189,98,64,0)_70%)]"
        aria-hidden="true"
      />
      <div
        className="dotgrid pointer-events-none absolute bottom-16 left-0 h-48 w-48 opacity-[0.22] [mask-image:linear-gradient(to_bottom_right,black,transparent)]"
        aria-hidden="true"
      />

      <div className="wrap relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 xl:gap-14">
          <div className="max-w-[36rem]">
            <div
              className="enter inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-forest/12 bg-cream/70 px-3 py-1.5 text-[11.5px] font-medium text-moss shadow-[0_4px_14px_-10px_rgba(19,37,29,0.4)] backdrop-blur"
              style={{ "--delay": "40ms" } as CSSProperties}
            >
              <span className="flex items-center gap-1.5 font-semibold text-forest">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-clay/60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-clay" />
                </span>
                New
              </span>
              <span className="h-3 w-px bg-line" aria-hidden="true" />
              <span>AI research help, grounded in your catalogue</span>
              <Icon name="arrow-right" size={12} className="text-moss" />
            </div>

            <h1
              className="enter mt-6 font-display text-[2.85rem] leading-[0.98] tracking-[-0.025em] text-ink sm:text-[3.7rem] lg:text-[3.55rem] xl:text-[4.35rem]"
              style={{ "--delay": "120ms" } as CSSProperties}
            >
              The library that
              <br className="hidden lg:block" />{" "}
              <em className="marker font-normal italic">keeps up</em> with your
              classroom.
            </h1>

            <p
              className="enter mt-5 max-w-[32rem] text-[16px] leading-[1.65] text-moss sm:mt-6 sm:text-[17px]"
              style={{ "--delay": "220ms" } as CSSProperties}
            >
              Stacks turns every syllabus into a ready-to-read library — licensed,
              accessible and waiting for students on day one. Less chasing links,
              more room to teach.
            </p>

            <div
              className="enter mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3"
              style={{ "--delay": "300ms" } as CSSProperties}
            >
              <a href="#demo" className="btn btn-primary w-full sm:w-auto">
                Book a campus demo
                <Icon name="arrow-right" size={16} />
              </a>
              <a href="#product" className="btn btn-ghost w-full !bg-cream/40 sm:w-auto">
                <span className="grid size-5 place-items-center rounded-full bg-forest/10">
                  <Icon name="play" size={9} className="ml-0.5 text-forest" />
                </span>
                Take the 2-min tour
              </a>
            </div>

            <div
              className="enter mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5"
              style={{ "--delay": "380ms" } as CSSProperties}
            >
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2">
                  <Avatar initials="AO" index={1} size="sm" />
                  <Avatar initials="MF" index={2} size="sm" />
                  <Avatar initials="PR" index={0} size="sm" />
                  <Avatar initials="+" index={4} size="sm" />
                </div>
                <div>
                  <Stars />
                  <p className="mt-0.5 text-[11px] font-medium text-moss">
                    Trusted by 240+ library teams
                  </p>
                </div>
              </div>
              <span className="hidden h-7 w-px bg-line sm:block" aria-hidden="true" />
              <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-moss">
                {["Free 30-day pilot", "SSO ready", "No student fees"].map((item) => (
                  <li key={item} className="flex items-center gap-1">
                    <Icon name="check-small" size={11} className="text-clay" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className="enter relative lg:pl-2"
            style={{ "--delay": "260ms" } as CSSProperties}
          >
            <HeroPreview />
          </div>
        </div>
      </div>
    </section>
  );
}

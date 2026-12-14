import { Icon, type IconName } from "./Icon";
import { ArrowLink, Eyebrow, Reveal } from "./ui";

const benefits: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "bookmarks",
    title: "Reading lists without the scavenger hunt",
    body: "Publish once, reuse forever. Availability and formats are checked for you, every term.",
  },
  {
    icon: "chat",
    title: "Support that scales with your cohort",
    body: "24/7 research help answers the routine questions, so librarians can focus on the complex ones.",
  },
  {
    icon: "layers",
    title: "One shared picture of access",
    body: "Lecturers, librarians and finance work from the same live data — no spreadsheets required.",
  },
  {
    icon: "clock",
    title: "Live in days, not semesters",
    body: "Import courses, connect your LMS and invite your team. No six-month implementation saga.",
  },
];

export function Benefits() {
  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="relative overflow-hidden bg-paper py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute -left-40 top-16 size-[28rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(220,234,184,0.55),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="wrap relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16 xl:gap-20">
          <Reveal className="relative pb-10 lg:pb-0">
            <div
              className="dotgrid absolute -bottom-2 -left-2 z-0 hidden h-40 w-40 opacity-30 sm:block"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[28px] border border-line/80 bg-sand shadow-[0_40px_80px_-50px_rgba(19,37,29,0.55)]">
              <img
                src="/images/library-hall.jpg"
                alt="Students reading at long oak tables in a sunlit, contemporary university library reading room"
                className="aspect-[4/3.15] w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-[1.035]"
                width={1200}
                height={945}
                loading="lazy"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,29,22,0.42),transparent_45%)]"
                aria-hidden="true"
              />
              <span className="glass absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[9.5px] font-semibold text-forest">
                <Icon name="library" size={11} />
                Built with 240+ librarians
              </span>
              <div className="glass absolute bottom-4 left-4 right-4 rounded-2xl p-3 sm:right-auto sm:min-w-[15.5rem]">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-moss">
                    Fall reading readiness
                  </p>
                  <span className="text-[11px] font-semibold text-forest">94%</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
                  <div className="h-full w-[94%] rounded-full bg-forest" />
                </div>
                <p className="mt-1.5 text-[8.5px] text-moss">
                  45 of 48 required titles ready · 3 in progress
                </p>
              </div>
            </div>

            <div className="absolute -bottom-1 -right-2 hidden w-[9.5rem] rotate-[3deg] overflow-hidden rounded-2xl border-[5px] border-paper bg-paper shadow-[0_24px_50px_-24px_rgba(19,37,29,0.55)] sm:block lg:-right-5 lg:w-[11.5rem]">
              <img
                src="/images/desk-detail.jpg"
                alt="A quiet study desk with an open book and notebook in warm morning light"
                className="aspect-[4/3] w-full object-cover"
                width={480}
                height={360}
                loading="lazy"
              />
              <div className="flex items-center justify-between gap-1 bg-paper px-2 py-1.5">
                <span className="text-[7.5px] font-semibold uppercase tracking-[0.08em] text-moss">
                  A calmer start
                </span>
                <Icon name="sparkles" size={9} className="text-clay" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <Eyebrow dot>The Stacks difference</Eyebrow>
            <h2
              id="why-heading"
              className="mt-4 font-display text-[2.4rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[3rem] lg:text-[3.4rem]"
            >
              Less chasing.{" "}
              <span className="italic text-clay">More teaching.</span>
            </h2>
            <p className="mt-4 max-w-[31rem] text-[15px] leading-[1.7] text-moss">
              Stacks was shaped by library teams who know the reality: full
              reading lists, tight budgets and a new cohort every twelve weeks.
              Here&apos;s what changes when the busywork disappears.
            </p>

            <ul className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:mt-8">
              {benefits.map((benefit) => (
                <li key={benefit.title} className="group flex items-start gap-3">
                  <span className="mt-0.5 grid size-8 flex-none place-items-center rounded-lg border border-forest/10 bg-cream text-forest transition-colors duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-lime">
                    <Icon name={benefit.icon} size={15} />
                  </span>
                  <div>
                    <h3 className="text-[13.5px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-[1.6] text-moss">
                      {benefit.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-2xl border border-line bg-cream/70 px-5 py-4">
              <div>
                <span className="font-display text-[1.8rem] leading-none text-forest">
                  6.4 hrs
                </span>
                <span className="mt-1 block text-[10.5px] text-moss">
                  saved per lecturer, monthly
                </span>
              </div>
              <span className="hidden h-8 w-px bg-line sm:block" aria-hidden="true" />
              <div>
                <span className="font-display text-[1.8rem] leading-none text-forest">
                  +31%
                </span>
                <span className="mt-1 block text-[10.5px] text-moss">
                  resource engagement, year one
                </span>
              </div>
            </div>

            <ArrowLink href="#stories" className="mt-6">
              Read the 2026 campus impact report
            </ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { Avatar, Eyebrow, Reveal, Stars } from "./ui";

function Institution({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-moss/80">
      {children}
    </span>
  );
}

export function Testimonials() {
  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="relative overflow-hidden border-y border-line bg-cream/70 py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute -right-32 top-24 size-[30rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(220,234,184,0.5),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="wrap relative z-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <Reveal className="max-w-[38rem]">
            <Eyebrow dot>Stories from campus</Eyebrow>
            <h2
              id="stories-heading"
              className="mt-4 font-display text-[2.4rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[3rem] lg:text-[3.4rem]"
            >
              The people who{" "}
              <span className="italic text-clay">know libraries</span> best.
            </h2>
          </Reveal>
          <Reveal delay={100} className="flex items-center gap-3.5">
            <span className="flex -space-x-2.5">
              <Avatar initials="AO" index={1} />
              <Avatar initials="MF" index={2} />
              <Avatar initials="EM" index={0} />
              <Avatar initials="PR" index={3} />
            </span>
            <p className="max-w-[12rem] text-[12px] leading-snug text-moss">
              <span className="font-semibold text-ink">340+</span> verified reviews
              from faculty and library teams.
            </p>
          </Reveal>
        </div>

        <div className="mt-11 grid gap-4 lg:grid-cols-12 lg:gap-5">
          {/* featured */}
          <Reveal className="lg:col-span-7">
            <figure className="group relative flex h-full flex-col overflow-hidden rounded-[26px] bg-forest-deep p-6 text-paper shadow-[0_30px_70px_-42px_rgba(10,29,22,0.9)] transition-transform duration-500 hover:-translate-y-1 sm:p-8">
              <div
                className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-[radial-gradient(circle,rgba(220,234,184,0.2),transparent_70%)]"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.06] text-lime">
                  <Icon name="quote" size={18} />
                </span>
                <span className="rounded-full border border-white/12 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-sage/80">
                  Head of Library Services
                </span>
              </div>

              <blockquote className="mt-6 flex-1">
                <p className="font-display text-[1.65rem] leading-[1.22] tracking-[-0.01em] text-paper sm:text-[1.95rem] lg:text-[2.1rem]">
                  &ldquo;We replaced six disconnected tools with Stacks. The access
                  picture alone changed how we plan our budget — and our students
                  felt the difference in{" "}
                  <span className="italic text-lime">week one.</span>&rdquo;
                </p>
              </blockquote>

              <figcaption className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex items-center gap-3">
                  <Avatar initials="MF" index={2} size="lg" className="!ring-forest-deep" />
                  <div>
                    <p className="text-[13px] font-semibold text-paper">Marcus Feld</p>
                    <p className="mt-0.5 text-[11px] text-sage/80">Bellamy University</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {[
                    { value: "6 → 1", label: "tools" },
                    { value: "2,400", label: "titles migrated" },
                    { value: "$48k", label: "saved annually" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="text-[13px] font-semibold leading-none text-lime">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[9px] text-sage/70">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </figcaption>
            </figure>
          </Reveal>

          <div className="grid gap-4 lg:col-span-5 lg:gap-5">
            <Reveal delay={80}>
              <div className="relative overflow-hidden rounded-[26px] border border-lime-deep/40 bg-lime p-6 sm:p-7">
                <Icon
                  name="sparkles"
                  size={70}
                  className="absolute -right-2 -top-2 text-forest/[0.08]"
                />
                <div className="flex items-end gap-2">
                  <span className="font-display text-[3rem] leading-none tracking-tight text-forest">
                    4.9
                  </span>
                  <span className="pb-1 text-[12px] font-medium text-forest/60">/ 5</span>
                  <Stars className="ml-1 pb-1.5 text-forest" />
                </div>
                <p className="mt-2 max-w-[17rem] text-[13px] font-medium leading-snug text-forest">
                  of faculty and librarians would recommend Stacks to a colleague.
                </p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <p className="text-[9.5px] uppercase tracking-[0.12em] text-forest/55">
                    G2 · Capterra · EDUCAUSE
                  </p>
                  <span className="flex size-7 items-center justify-center rounded-full bg-forest text-lime">
                    <Icon name="arrow-up-right" size={13} />
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <figure className="flex h-full flex-col rounded-[26px] border border-line bg-paper p-6 transition-all duration-500 hover:-translate-y-1 hover:border-sage hover:shadow-[0_24px_50px_-36px_rgba(19,37,29,0.45)] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <Stars />
                  <Icon name="quote" size={20} className="text-clay/40" />
                </div>
                <blockquote className="mt-3 flex-1">
                  <p className="text-[14px] leading-[1.68] text-ink/90">
                    &ldquo;I used to spend the first fortnight of term chasing
                    links. Now my reading list is live before the syllabus is
                    printed — and my students actually read it.&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <Avatar initials="AO" index={1} size="sm" />
                  <div>
                    <p className="text-[12px] font-semibold text-ink">Dr. Amara Osei</p>
                    <p className="text-[10px] text-moss">
                      Lecturer, Political Science · Westgate
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-4" delay={60}>
            <figure className="flex h-full flex-col rounded-[26px] border border-line bg-paper p-6 transition-all duration-500 hover:-translate-y-1 hover:border-sage hover:shadow-[0_24px_50px_-36px_rgba(19,37,29,0.45)] sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <Institution>Aurora State · Year 2</Institution>
                <Stars />
              </div>
              <blockquote className="mt-4 flex-1">
                <p className="text-[14px] leading-[1.7] text-ink/90">
                  &ldquo;I found three sources I&apos;d never have discovered on my
                  own, and every one came with a proper citation. It feels like
                  having a librarian in my pocket at 2am.&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <Avatar initials="PR" index={0} size="sm" />
                <div>
                  <p className="text-[12px] font-semibold text-ink">Priya Raman</p>
                  <p className="text-[10px] text-moss">BSc Environmental Science</p>
                </div>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="lg:col-span-4" delay={120}>
            <figure className="flex h-full flex-col rounded-[26px] border border-line bg-sand/60 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-sage hover:shadow-[0_24px_50px_-36px_rgba(19,37,29,0.45)] sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <Institution>Meridian Institute</Institution>
                <Icon name="quote" size={20} className="text-clay/40" />
              </div>
              <blockquote className="mt-4 flex-1">
                <p className="text-[14px] leading-[1.7] text-ink/90">
                  &ldquo;Implementation took a fortnight, not a semester. Our
                  librarians were confident, our faculty were on board, and
                  orientation ran without a single access ticket.&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <Avatar initials="EM" index={3} size="sm" />
                <div>
                  <p className="text-[12px] font-semibold text-ink">Dr. Elias Moreau</p>
                  <p className="text-[10px] text-moss">Dean of Academic Affairs</p>
                </div>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="lg:col-span-4" delay={180}>
            <div className="relative flex h-full flex-col overflow-hidden rounded-[26px] border border-forest/15 bg-sage-soft/70 p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#4b6142]">
                  Faculty adoption
                </span>
                <span className="grid size-8 place-items-center rounded-lg bg-forest text-lime">
                  <Icon name="graduation" size={15} />
                </span>
              </div>
              <p className="mt-6 font-display text-[2.9rem] leading-none tracking-tight text-forest">
                92<span className="text-[1.7rem]">%</span>
              </p>
              <p className="mt-2 max-w-[15rem] text-[13px] leading-snug text-[#43583a]">
                of lecturers publish their reading lists before week one with
                Stacks.
              </p>
              <div className="mt-auto pt-6">
                <div className="h-1.5 overflow-hidden rounded-full bg-white/60">
                  <div className="h-full w-[92%] rounded-full bg-forest" />
                </div>
                <p className="mt-2 text-[10px] text-[#4b6142]">
                  Across 240 partner campuses, 2025–26 academic year
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

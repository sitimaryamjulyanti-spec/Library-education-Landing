import { useState } from "react";
import { cn } from "../utils/cn";
import { Icon } from "./Icon";
import { Avatar, Eyebrow, Reveal } from "./ui";

const faqs = [
  {
    question: "How long does it take to get up and running?",
    answer:
      "Most single-department pilots are live within 48 hours. A campus-wide launch typically takes two to four weeks, including SSO, LMS integration and your catalogue import. Your onboarding lead handles the technical work — your team imports courses, invites faculty and publishes.",
  },
  {
    question: "Does Stacks replace our LMS or library management system?",
    answer:
      "No — Stacks sits happily alongside both. We integrate with Canvas, Moodle and Blackboard via LTI, and connect to systems like Alma, Sierra, Koha and Primo or Summon, so your existing investments keep working.",
  },
  {
    question: "Can we use our existing ebook and journal licences?",
    answer:
      "Yes. We don't resell content. Stacks reads your current holdings and licence terms — including COUNTER usage data — so availability, coverage and recommendations reflect what students can actually open today.",
  },
  {
    question: "How do you handle student privacy and accessibility?",
    answer:
      "Stacks is FERPA and GDPR aligned, SOC 2 Type II audited, and never trains AI on identifiable student data. The platform targets WCAG 2.2 AA, supports keyboard-first navigation and alternative formats, and we share a current VPAT during procurement.",
  },
  {
    question: "What counts as an active student?",
    answer:
      "Any student enrolled in a course with a Stacks reading list during the billing term. Summer and intersession terms are included at no extra cost, and students never pay a fee — not for access, reading lists or research help.",
  },
  {
    question: "Is there a pilot for a single department?",
    answer:
      "Yes. The Department pilot runs for 30 days with up to 500 students, no card required. It includes onboarding, LMS sync and full access checks. If you don't continue, the reading-list templates you build are yours to keep.",
  },
  {
    question: "Can you support a consortium or shared catalogue?",
    answer:
      "Absolutely. Consortium customers get multi-campus administration, shared licensing analytics with campus-level privacy, a group discovery layer and custom data residency. Our team has migrated shared catalogues across four continents.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative border-t border-line bg-paper py-20 lg:py-28"
    >
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Reveal className="lg:sticky lg:top-28">
              <Eyebrow dot>Questions, answered</Eyebrow>
              <h2
                id="faq-heading"
                className="mt-4 font-display text-[2.4rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[3rem]"
              >
                Good questions.{" "}
                <span className="italic text-clay">Straight answers.</span>
              </h2>
              <p className="mt-4 max-w-[22rem] text-[14px] leading-[1.7] text-moss">
                A few things library and faculty teams ask before they see
                Stacks for themselves.
              </p>

              <div className="mt-7 rounded-[22px] border border-line bg-cream p-5 shadow-[0_20px_50px_-40px_rgba(19,37,29,0.5)] sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    <Avatar initials="MR" index={0} size="sm" />
                    <Avatar initials="JL" index={2} size="sm" />
                    <Avatar initials="SK" index={3} size="sm" />
                  </div>
                  <span className="flex items-center gap-1 text-[9.5px] font-semibold text-[#3d5434]">
                    <span className="size-1.5 rounded-full bg-[#6d8b57]" aria-hidden="true" />
                    Librarians on the team
                  </span>
                </div>
                <p className="mt-3 text-[13.5px] font-semibold leading-snug text-ink">
                  Still curious? Talk to a real librarian.
                </p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-moss">
                  No scripted sales call. Just a practical conversation about your
                  catalogue, your budget and your term.
                </p>
                <a
                  href="mailto:hello@stacks.education"
                  className="mt-4 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-forest transition-colors hover:text-clay"
                >
                  <Icon name="mail" size={13} />
                  hello@stacks.education
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={80}>
            <div className="border-t border-line">
              {faqs.map((faq, index) => {
                const isOpen = open === index;

                return (
                  <div key={faq.question} className="border-b border-line">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        id={`faq-trigger-${index}`}
                        className="group flex w-full items-start justify-between gap-5 py-5 text-left"
                      >
                        <span
                          className={cn(
                            "text-[14.5px] font-medium leading-snug tracking-[-0.01em] transition-colors sm:text-[15.5px]",
                            isOpen ? "text-forest" : "text-ink group-hover:text-forest"
                          )}
                        >
                          {faq.question}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 grid size-7 flex-none place-items-center rounded-full border transition-all duration-300",
                            isOpen
                              ? "rotate-180 border-forest bg-forest text-lime"
                              : "border-line bg-cream text-moss group-hover:border-sage group-hover:text-forest"
                          )}
                          aria-hidden="true"
                        >
                          <Icon name="chevron-down" size={13} />
                        </span>
                      </button>
                    </h3>
                    <div
                      className="accordion-panel"
                      data-open={isOpen}
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${index}`}
                      aria-hidden={!isOpen}
                    >
                      <div>
                        <p className="max-w-[36rem] pb-5 pr-9 text-[13px] leading-[1.75] text-moss">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-5 flex flex-wrap items-center gap-1.5 text-[11.5px] text-moss">
              Can&apos;t find your answer?{" "}
              <a
                href="#demo"
                className="font-semibold text-forest underline decoration-line underline-offset-4 transition-colors hover:text-clay"
              >
                Ask us directly
              </a>
              <span aria-hidden="true">·</span>
              <span>We reply within one business day.</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

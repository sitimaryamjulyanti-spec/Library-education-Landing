import { useState } from "react";
import { cn } from "../utils/cn";
import { Icon } from "./Icon";
import { Eyebrow, Reveal } from "./ui";

type Billing = "monthly" | "annual";

const plans = [
  {
    name: "Department",
    tagline: "For one programme or faculty getting started.",
    monthly: 249,
    annual: 199,
    cta: "Start a department pilot",
    href: "#demo",
    featured: false,
    features: [
      "Up to 500 active students",
      "Course reading-list builder",
      "LMS sync — Canvas, Moodle, Blackboard",
      "Availability checks & alerts",
      "Standard engagement analytics",
      "Email support, one business day",
    ],
  },
  {
    name: "Campus",
    tagline: "For colleges ready to connect the whole library.",
    monthly: 749,
    annual: 599,
    cta: "Book a campus demo",
    href: "#demo",
    featured: true,
    features: [
      "Unlimited students & courses",
      "Full access intelligence",
      "AI research companion",
      "SSO, SCIM & FERPA toolkit",
      "Advanced analytics & board reports",
      "Accessibility suite + alt formats",
      "Dedicated success partner",
      "99.9% uptime SLA",
    ],
  },
  {
    name: "Consortium",
    tagline: "For multi-campus systems and shared collections.",
    monthly: null,
    annual: null,
    cta: "Talk to our team",
    href: "#demo",
    featured: false,
    features: [
      "Everything in Campus, at scale",
      "Multi-campus administration",
      "Shared licensing analytics",
      "Custom data residency",
      "Consortium discovery layer",
      "Named implementation leads",
      "Quarterly strategy reviews",
    ],
  },
];

const included = [
  "Unlimited student access",
  "SSO & SCIM",
  "Accessibility suite",
  "99.9% uptime SLA",
];

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("annual");

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="relative py-20 lg:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-24 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(220,234,184,0.4),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="wrap">
        <Reveal className="mx-auto max-w-[42rem] text-center">
          <Eyebrow dot className="justify-center">
            Plans &amp; pricing
          </Eyebrow>
          <h2
            id="pricing-heading"
            className="mt-4 font-display text-[2.4rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[3rem] lg:text-[3.4rem]"
          >
            One subscription.{" "}
            <span className="italic text-clay">Every student covered.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[32rem] text-[15px] leading-[1.7] text-moss">
            Start with a department or roll out across campus. No per-seat
            surprises, no student fees, no procurement maze.
          </p>
        </Reveal>

        <Reveal delay={80} className="mt-8 flex flex-col items-center">
          <div
            role="group"
            aria-label="Choose a billing period"
            className="relative flex items-center rounded-full border border-line bg-cream p-1 shadow-[0_8px_20px_-18px_rgba(19,37,29,0.4)]"
          >
            {(["monthly", "annual"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setBilling(option)}
                aria-pressed={billing === option}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-semibold transition-all duration-300",
                  billing === option
                    ? "bg-forest text-paper shadow-[0_6px_14px_-8px_rgba(10,29,22,0.7)]"
                    : "text-moss hover:text-ink"
                )}
              >
                {option === "monthly" ? "Monthly" : "Annual"}
                {option === "annual" && (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.04em] transition-colors",
                      billing === "annual"
                        ? "bg-lime text-forest-deep"
                        : "bg-sage-soft text-[#3d5434]"
                    )}
                  >
                    Save 20%
                  </span>
                )}
              </button>
            ))}
          </div>
          <p className="mt-2.5 text-[10.5px] text-moss" aria-live="polite">
            {billing === "annual"
              ? "Billed annually · two months free"
              : "Billed monthly · switch or cancel anytime"}
          </p>
        </Reveal>

        <div className="mt-9 grid gap-4 lg:grid-cols-3 lg:gap-5">
          {plans.map((plan, index) => {
            const price = billing === "annual" ? plan.annual : plan.monthly;
            const isFeatured = plan.featured;

            return (
              <Reveal key={plan.name} delay={index * 90} className="h-full">
                <article
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden rounded-[26px] border p-6 transition-all duration-500 hover:-translate-y-1 sm:p-7",
                    isFeatured
                      ? "border-forest-deep bg-forest-deep text-paper shadow-[0_36px_70px_-42px_rgba(10,29,22,0.9)]"
                      : "border-line bg-cream text-ink hover:border-sage hover:shadow-[0_26px_54px_-40px_rgba(19,37,29,0.45)]"
                  )}
                >
                  {isFeatured && (
                    <>
                      <div
                        className="pointer-events-none absolute -right-20 -top-24 size-56 rounded-full bg-[radial-gradient(circle,rgba(220,234,184,0.22),transparent_70%)]"
                        aria-hidden="true"
                      />
                      <span className="absolute right-5 top-5 rounded-full bg-lime px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-[0.1em] text-forest-deep">
                        Most chosen
                      </span>
                    </>
                  )}

                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "grid size-8 place-items-center rounded-lg",
                        isFeatured ? "bg-white/10 text-lime" : "bg-sage-soft/70 text-forest"
                      )}
                    >
                      <Icon
                        name={plan.name === "Department" ? "book" : plan.name === "Campus" ? "library" : "globe"}
                        size={15}
                      />
                    </span>
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em]">
                      {plan.name}
                    </h3>
                  </div>

                  <p
                    className={cn(
                      "mt-3 max-w-[16rem] text-[12.5px] leading-[1.6]",
                      isFeatured ? "text-sage/85" : "text-moss"
                    )}
                  >
                    {plan.tagline}
                  </p>

                  <div className="mt-6 flex min-h-[4.4rem] items-end gap-1.5">
                    {price !== null ? (
                      <>
                        <span className="flex items-start">
                          <span
                            className={cn(
                              "mt-1.5 text-[14px] font-medium",
                              isFeatured ? "text-sage/80" : "text-moss"
                            )}
                          >
                            $
                          </span>
                          <span
                            key={`${plan.name}-${billing}`}
                            className="animate-panel font-display text-[3.1rem] leading-none tracking-[-0.02em]"
                          >
                            {price}
                          </span>
                        </span>
                        <span
                          className={cn(
                            "pb-1.5 text-[11px] leading-tight",
                            isFeatured ? "text-sage/75" : "text-moss"
                          )}
                        >
                          per month
                          <br />
                          billed {billing === "annual" ? "annually" : "monthly"}
                        </span>
                      </>
                    ) : (
                      <span className="pb-1 font-display text-[2.2rem] leading-none tracking-[-0.02em]">
                        Let&apos;s talk
                      </span>
                    )}
                  </div>

                  <a
                    href={plan.href}
                    className={cn(
                      "btn mt-6 w-full",
                      isFeatured ? "btn-lime" : "btn-ghost"
                    )}
                  >
                    {plan.cta}
                    <Icon name="arrow-right" size={14} />
                  </a>

                  <ul
                    className={cn(
                      "mt-6 space-y-2.5 border-t pt-5",
                      isFeatured ? "border-white/10" : "border-line"
                    )}
                  >
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span
                          className={cn(
                            "mt-0.5 grid size-3.5 flex-none place-items-center rounded-full",
                            isFeatured
                              ? "bg-lime/15 text-lime"
                              : "bg-sage-soft text-[#3d5434]"
                          )}
                        >
                          <Icon name="check-small" size={9} />
                        </span>
                        <span
                          className={cn(
                            "text-[11.5px] leading-[1.5]",
                            isFeatured ? "text-paper/85" : "text-ink/80"
                          )}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p
                    className={cn(
                      "mt-auto pt-6 text-[9.5px] leading-relaxed",
                      isFeatured ? "text-sage/60" : "text-moss/80"
                    )}
                  >
                    {plan.name === "Department"
                      ? "Free 30-day pilot. Upgrade to Campus whenever you're ready."
                      : plan.name === "Campus"
                        ? "Includes onboarding for your whole library team."
                        : "Volume pricing tailored to your member institutions."}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={80}>
          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-line bg-cream/70 px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-moss">
              Included in every plan
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:flex sm:flex-wrap sm:items-center">
              {included.map((item) => (
                <li key={item} className="flex items-center gap-1.5 text-[11px] text-ink/80">
                  <Icon name="check-small" size={11} className="text-clay" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10.5px] text-moss">
            <span className="flex items-center gap-1.5">
              <Icon name="shield" size={12} className="text-forest" />
              30-day pilot
            </span>
            <span className="flex items-center gap-1.5">
              <Icon name="close" size={12} className="text-forest" />
              Cancel anytime
            </span>
            <span className="flex items-center gap-1.5">
              <Icon name="check-small" size={12} className="text-forest" />
              No setup fees
            </span>
            <span className="basis-full text-center sm:basis-auto">
              Prices in USD. Student access is always free.{" "}
              <a href="#demo" className="underline decoration-line underline-offset-2 hover:text-forest">
                Nonprofit &amp; small-college pricing
              </a>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

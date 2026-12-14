import { useState, type FormEvent } from "react";
import { Icon } from "./Icon";
import { Eyebrow, Reveal, Stars } from "./ui";

export function CTA() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());

    if (!valid) {
      setStatus("error");
      return;
    }

    setStatus("success");
  };

  return (
    <section id="demo" aria-labelledby="demo-heading" className="relative pb-20 pt-4 lg:pb-28">
      <div className="wrap">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-forest-deep text-paper shadow-[0_50px_100px_-50px_rgba(10,29,22,0.75)] sm:rounded-[34px]">
            <div
              className="grid-lines pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_80%)]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -left-24 top-0 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(220,234,184,0.18),transparent_68%)]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-32 right-0 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(189,98,64,0.18),transparent_70%)]"
              aria-hidden="true"
            />

            <div className="relative grid lg:grid-cols-[1.12fr_0.88fr]">
              <div className="p-6 sm:p-10 lg:p-14">
                <Eyebrow tone="dark" dot>
                  Your next chapter
                </Eyebrow>
                <h2
                  id="demo-heading"
                  className="mt-4 max-w-[26rem] font-display text-[2.25rem] leading-[1.02] tracking-[-0.02em] text-paper sm:text-[2.9rem] lg:text-[3.25rem]"
                >
                  A better library starts with{" "}
                  <span className="italic text-lime">one conversation.</span>
                </h2>
                <p className="mt-4 max-w-[28rem] text-[14px] leading-[1.7] text-sage/90">
                  See Stacks with your own catalogue, your own courses and your own
                  team. A 20-minute walkthrough — no slide deck required.
                </p>

                {status === "success" ? (
                  <div
                    className="mt-7 rounded-2xl border border-lime/25 bg-lime/10 p-5"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="flex items-start gap-3">
                      <span className="grid size-9 flex-none place-items-center rounded-full bg-lime text-forest-deep">
                        <Icon name="check-small" size={18} />
                      </span>
                      <div>
                        <p className="text-[14px] font-semibold text-paper">
                          Request received — thank you.
                        </p>
                        <p className="mt-1 text-[12px] leading-relaxed text-sage/90">
                          A member of our team (a former librarian, most likely)
                          will email <span className="font-medium text-lime">{email}</span>{" "}
                          within one business day with a few times that suit your
                          campus.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setEmail("");
                            setStatus("idle");
                          }}
                          className="mt-3 text-[11px] font-semibold text-lime underline decoration-lime/40 underline-offset-4 hover:text-white"
                        >
                          Send another request
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-7 max-w-[30rem]">
                    <label htmlFor="demo-email" className="sr-only">
                      Work email address
                    </label>
                    <div className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-white/[0.07] p-1.5 backdrop-blur-sm sm:flex-row sm:rounded-full">
                      <input
                        id="demo-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        required
                        placeholder="you@yourcollege.edu"
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          if (status === "error") setStatus("idle");
                        }}
                        aria-invalid={status === "error"}
                        aria-describedby={status === "error" ? "demo-email-error" : undefined}
                        className="w-full flex-1 rounded-full bg-transparent px-4 py-3 text-[13px] text-paper placeholder:text-sage/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime/70 sm:py-2.5"
                      />
                      <button type="submit" className="btn btn-lime w-full !py-3 sm:w-auto sm:!py-2.5">
                        Book my demo
                        <Icon name="arrow-right" size={15} />
                      </button>
                    </div>
                    {status === "error" && (
                      <p
                        id="demo-email-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-[11.5px] font-medium text-[#f0c3ae]"
                      >
                        <Icon name="alert" size={12} />
                        Please enter a valid work email so we can reply.
                      </p>
                    )}
                    <p className="mt-2.5 text-[10.5px] text-sage/65">
                      No spam, no shared lists. Reply within one business day.
                    </p>
                  </form>
                )}

                <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[10.5px] text-sage/80">
                    {["20-minute walkthrough", "No obligation", "Real answers"].map((item) => (
                      <li key={item} className="flex items-center gap-1.5">
                        <Icon name="check-small" size={10} className="text-lime" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="mailto:hello@stacks.education"
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium text-sage/80 transition-colors hover:text-paper"
                  >
                    <Icon name="mail" size={12} />
                    hello@stacks.education
                  </a>
                </div>
              </div>

              <div className="relative hidden p-3 pl-0 lg:block">
                <div className="relative h-full min-h-[27rem] overflow-hidden rounded-[24px] border border-white/10">
                  <img
                    src="/images/desk-detail.jpg"
                    alt="A sunlit desk with an open book, notebook and laptop at the start of a new semester"
                    className="absolute inset-0 h-full w-full object-cover"
                    width={960}
                    height={720}
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,29,22,0.92),rgba(10,29,22,0.18)_55%,rgba(10,29,22,0.25))]"
                    aria-hidden="true"
                  />
                  <span className="glass-dark absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[9.5px] font-medium text-lime">
                    <Icon name="sparkles" size={10} />
                    Guided by librarians
                  </span>
                  <div className="glass-dark absolute bottom-4 left-4 right-4 rounded-2xl p-4">
                    <Stars className="text-lime" />
                    <p className="mt-2 font-display text-[1.15rem] leading-snug text-paper">
                      &ldquo;Our students noticed the difference in week one.&rdquo;
                    </p>
                    <p className="mt-2 text-[9.5px] text-sage/80">
                      Marcus Feld · Head of Library Services, Bellamy University
                    </p>
                  </div>
                  <div className="glass-dark absolute right-4 top-16 flex items-center gap-2 rounded-xl px-2.5 py-2">
                    <Icon name="clock" size={13} className="text-lime" />
                    <span className="text-[9px] leading-tight text-paper/90">
                      <strong className="block font-semibold">14 days</strong>
                      average launch
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

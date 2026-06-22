import { Sparkles, Clock, Stethoscope, HeartHandshake } from "lucide-react";
import Reveal from "./Reveal";
import { reviews } from "@/lib/clinic";

const pillars = [
  {
    icon: Sparkles,
    title: "Clean and well kept",
    body: "Organised, hygienic facilities that patients and families notice the moment they walk in.",
  },
  {
    icon: Clock,
    title: "Quick, minimal waiting",
    body: "A calm queue and efficient service, the kind of front desk that respects your time.",
  },
  {
    icon: Stethoscope,
    title: "Qualified, patient doctors",
    body: "Attentive consultations, with clear explanations and a plan you can actually follow.",
  },
  {
    icon: HeartHandshake,
    title: "Caring, polite staff",
    body: "From reception to the lab to the pharmacy, the same warm, professional tone.",
  },
];

export default function WhyOlive() {
  return (
    <section id="why" className="border-y border-line bg-panel">
      <div className="mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <Reveal>
          <p className="text-eyebrow uppercase text-olive">Why Olive</p>
          <h2 className="mt-2 max-w-2xl font-display text-[2rem] font-700 leading-tight tracking-tight text-ink sm:text-[2.4rem]">
            A facility the coastal community trusts at any hour.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => {
            const I = p.icon;
            return (
              <Reveal key={p.title} delay={0.04 * i}>
                <article className="flex h-full flex-col rounded-card border border-line bg-bg p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-olive/10 text-olive">
                    <I className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display font-600 text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-[0.94rem] leading-relaxed text-ink/70">
                    {p.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={0.05 * i}>
              <figure className="flex h-full flex-col rounded-card border border-line bg-bg p-6">
                <svg
                  className="h-5 w-5 text-leaf"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M7 7c-2.5 0-4 2-4 4 0 3 3 5 6 5V13H7c0-1.5 1-2.5 2-3V7Zm10 0c-2.5 0-4 2-4 4 0 3 3 5 6 5V13h-2c0-1.5 1-2.5 2-3V7Z" />
                </svg>
                <blockquote className="mt-3 font-display text-[1rem] leading-relaxed text-ink/85">
                  {r.quote}
                </blockquote>
                <figcaption className="mt-4 flex items-center justify-between border-t border-line pt-3 text-sm">
                  <span className="font-500 text-ink">{r.name}</span>
                  <span className="text-ink/45">Google review</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

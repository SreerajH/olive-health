import {
  Accessibility as A11yIcon,
  Baby,
  Users,
  CreditCard,
} from "lucide-react";
import Reveal from "./Reveal";
import { clinic } from "@/lib/clinic";

const groups = [
  {
    icon: A11yIcon,
    title: "Wheelchair accessible",
    items: [
      "Accessible car park",
      "Accessible entrance",
      "Accessible seating",
      "Accessible toilet",
    ],
  },
  {
    icon: Users,
    title: "Inclusive facilities",
    items: ["Gender neutral toilets", "Friendly to all visitors"],
  },
  {
    icon: Baby,
    title: "Families with children",
    items: [
      "Nursing room for children",
      "Calm, family friendly reception",
    ],
  },
  {
    icon: CreditCard,
    title: "Easy payments",
    items: ["Credit cards", "Debit cards", "NFC tap to pay"],
  },
];

export default function Accessibility() {
  return (
    <section id="accessibility" className="bg-bg">
      <div className="mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-eyebrow uppercase text-olive">
              Accessibility and comfort
            </p>
            <h2 className="mt-2 font-display text-[2rem] font-700 leading-tight tracking-tight text-ink sm:text-[2.4rem]">
              Built so anyone can walk in.
            </h2>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-ink/75">
              Plain practical things, not a badge wall. The centre is designed
              so a wheelchair user, a young family, and an elderly visitor can
              all be looked after with the same ease.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g, i) => {
            const I = g.icon;
            return (
              <Reveal key={g.title} delay={0.04 * i}>
                <article className="flex h-full flex-col rounded-card border border-line bg-panel p-5 shadow-soft">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-leaf/15 text-olive-d">
                    <I className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display font-600 text-ink">
                    {g.title}
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-[0.92rem] leading-relaxed text-ink/70">
                    {g.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-olive" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.16}>
          <p className="mt-8 text-sm text-ink/55">
            All accessibility features verified at the Vatanapally facility.
            Payments accepted: {clinic.payments}.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

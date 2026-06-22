import { MessageCircle, Home, Clock, FileText } from "lucide-react";
import Reveal from "./Reveal";
import { HomeCollectionIcon } from "./ServiceIcons";
import { waLink } from "@/lib/clinic";

const steps = [
  {
    icon: MessageCircle,
    title: "Book on WhatsApp",
    body: "Send us the test and your preferred time. We confirm in a short message.",
  },
  {
    icon: Home,
    title: "We come to you",
    body: "A trained team visits your home at the agreed time, takes the sample, and leaves.",
  },
  {
    icon: FileText,
    title: "Results without delay",
    body: "Reports are shared as soon as they are ready, on WhatsApp or in person.",
  },
];

export default function HomeCollection() {
  const wa = waLink(
    "Hi Olive Health Care, I would like to book a home sample collection. My name is __, the test is __, the patient's age is __, and my address is __."
  );

  return (
    <section id="home-collection" className="bg-bg">
      <div className="mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal className="flex flex-col">
            <p className="text-eyebrow uppercase text-olive">
              We come to you
            </p>
            <h2 className="mt-2 font-display text-[2rem] font-700 leading-tight tracking-tight text-ink sm:text-[2.4rem]">
              Home sample
              <br />
              collection, on time.
            </h2>
            <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-ink/75">
              For families and patients who cannot travel, a trained team
              collects samples from home and gets reports back without delay.
              It is one of the things our community trusts us for, week after
              week.
            </p>

            <figure className="mt-7 rounded-card border border-line bg-panel p-6 shadow-soft">
              <svg
                className="h-5 w-5 text-leaf"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M7 7c-2.5 0-4 2-4 4 0 3 3 5 6 5V13H7c0-1.5 1-2.5 2-3V7Zm10 0c-2.5 0-4 2-4 4 0 3 3 5 6 5V13h-2c0-1.5 1-2.5 2-3V7Z" />
              </svg>
              <blockquote className="mt-3 font-display text-[1.05rem] leading-relaxed text-ink/85">
                Their home collection really helped us. My parents could not
                go out for checkups, so their team came every week, on time,
                and gave results without delay. Professional and reliable.
              </blockquote>
              <figcaption className="mt-3 text-sm text-ink/55">
                — Nafiya Haris, Google review
              </figcaption>
            </figure>

            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-olive px-5 py-3 text-sm font-500 text-bg shadow-soft transition-colors hover:bg-olive-d"
            >
              <MessageCircle className="h-4 w-4" />
              Book home collection
            </a>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-4">
            <div className="flex items-center gap-3 rounded-card border border-line bg-panel px-5 py-4 shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-olive/10 text-olive">
                <HomeCollectionIcon className="h-7 w-7" />
              </span>
              <div>
                <p className="font-display font-600 text-ink">
                  Available across Vatanapally and nearby
                </p>
                <p className="text-sm text-ink/60">
                  Daily slots. Weekly visits for those on long-term care.
                </p>
              </div>
            </div>

            <ol className="grid gap-3">
              {steps.map((s, i) => {
                const I = s.icon;
                return (
                  <li
                    key={s.title}
                    className="flex items-start gap-4 rounded-card border border-line bg-panel p-5 shadow-soft"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bg font-display font-600 text-olive-d">
                      {i + 1}
                    </span>
                    <div>
                      <p className="flex items-center gap-2 font-display font-600 text-ink">
                        <I className="h-4 w-4 text-olive" />
                        {s.title}
                      </p>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-ink/70">
                        {s.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="flex items-start gap-3 rounded-xl border border-line/80 bg-bg px-4 py-3 text-sm text-ink/65">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-olive" />
              <span>
                Fasting tests are best booked for early morning collection.
                Mention any prep notes from your doctor when you book.
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

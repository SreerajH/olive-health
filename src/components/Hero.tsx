"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import OpenStatus from "./OpenStatus";
import { clinic, telLink, waDefault } from "@/lib/clinic";

export default function Hero() {
  const reduce = useReducedMotion();
  const fadeUp = (delay: number) =>
        delay === 0
            ? { initial: { opacity: 0 }, animate: { opacity: 1 } }
            : {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: {
                    duration: 0.6,
                    delay,
                    ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
                },
            };

  return (
    <section className="relative overflow-hidden bg-leaf-wash pt-28 sm:pt-32">
      <div className="mx-auto grid max-w-content gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-24">
        <div className="flex flex-col items-start">
          <motion.div {...fadeUp(0)}>
            <OpenStatus />
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-6 font-display text-[2.4rem] font-700 leading-[1.05] tracking-tight text-ink sm:text-[3rem] lg:text-[3.4rem]"
          >
            Care, any hour.
            <br />
            Close to home.
          </motion.h1>

          <motion.p
            {...fadeUp(0.14)}
            className="mt-3 font-malayalam text-lg text-olive-d/85 sm:text-xl"
          >
            എപ്പോഴും തുറന്നിരിക്കുന്നു, നിങ്ങളുടെ അരികിൽ.
          </motion.p>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-ink/70"
          >
            A 24 hour community health centre on Chilanka Beach Road,
            Vatanapally. Casualty, lab tests with home sample collection,
            pharmacy, eye care and general consultations. Walk in any hour,
            every day.
          </motion.p>

          <motion.div
            {...fadeUp(0.26)}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href={telLink}
              className="inline-flex items-center gap-2 rounded-full bg-olive px-5 py-3 text-sm font-500 text-bg shadow-soft transition-colors hover:bg-olive-d"
            >
              <Phone className="h-4 w-4" />
              Call {clinic.phone.display}
            </a>
            <a
              href={waDefault}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-5 py-3 text-sm font-500 text-ink transition-colors hover:border-olive hover:text-olive"
            >
              <MessageCircle className="h-4 w-4" />
              Message on WhatsApp
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.32)}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink/65"
          >
            <span className="inline-flex items-center gap-1.5">
              <span className="text-olive">★</span>
              <span className="font-500 text-ink">{clinic.rating}</span>
              <span>·</span>
              <span>{clinic.reviewCount}+ Google reviews</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-olive" />
              {clinic.locality}
            </span>
          </motion.div>
        </div>

        {/* Right panel — calm front-desk illustration card */}
        <motion.aside
          {...fadeUp(0.18)}
          className="relative hidden lg:block"
          aria-hidden
        >
          <FrontDeskCard />
        </motion.aside>
      </div>
    </section>
  );
}

function FrontDeskCard() {
  return (
    <div className="relative rounded-card border border-line bg-panel p-6 shadow-lift">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-eyebrow uppercase text-olive">Today at Olive</p>
          <p className="mt-1 font-display text-lg font-600 text-ink">
            Open all day, all night
          </p>
        </div>
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-3 w-3 animate-pulseSignal rounded-full bg-signal" />
        </span>
      </div>

      <ul className="mt-5 divide-y divide-line/80 border-y border-line/80">
        {[
          { time: "00:00", note: "Casualty open, doctor on duty" },
          { time: "06:00", note: "Home sample collection rounds" },
          { time: "09:00", note: "OP consultations, pharmacy" },
          { time: "18:00", note: "Eye care, evening consultations" },
          { time: "23:59", note: "Casualty open, doctor on duty" },
        ].map((row) => (
          <li
            key={row.time}
            className="flex items-baseline gap-4 py-2.5 text-sm"
          >
            <span className="w-12 shrink-0 font-display text-ink/55 tabular-nums">
              {row.time}
            </span>
            <span className="text-ink/80">{row.note}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 grid grid-cols-3 gap-3 text-center">
        {[
          { label: "Casualty", v: "24/7" },
          { label: "Pharmacy", v: "On site" },
          { label: "Home collection", v: "Daily" },
        ].map((b) => (
          <div
            key={b.label}
            className="rounded-xl border border-line bg-bg px-2 py-2.5"
          >
            <p className="font-display text-sm font-600 text-olive-d">{b.v}</p>
            <p className="mt-0.5 text-[0.72rem] uppercase tracking-wider text-ink/55">
              {b.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

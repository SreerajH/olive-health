"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import OpenStatus from "./OpenStatus";
import Reveal from "./Reveal";
import { iconForService } from "./ServiceIcons";
import { services, telLink, waLink, type ServiceId } from "@/lib/clinic";

export default function ServiceNavigator() {
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState<ServiceId>("emergency");
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const active = services.find((s) => s.id === activeId)!;
  const Icon = iconForService(active.id);

  const onKey = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const idx = services.findIndex((s) => s.id === activeId);
      const next =
        e.key === "ArrowRight"
          ? (idx + 1) % services.length
          : (idx - 1 + services.length) % services.length;
      const nextId = services[next].id;
      setActiveId(nextId);
      buttonRefs.current[nextId]?.focus();
    },
    [activeId]
  );

  return (
    <section id="services" className="border-y border-line bg-panel">
      <div className="mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <Reveal>
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-eyebrow uppercase text-olive">
                What do you need today?
              </p>
              <h2 className="mt-2 font-display text-[2rem] font-700 leading-tight tracking-tight text-ink sm:text-[2.4rem]">
                Tell us why you are here.
              </h2>
              <p className="mt-2 max-w-xl text-ink/70">
                A calm front desk on a page. Pick a service to see what to
                expect and reach the right team straight away.
              </p>
            </div>
            <OpenStatus className="shrink-0" />
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div
            role="tablist"
            aria-label="Service navigator"
            onKeyDown={onKey}
            className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          >
            {services.map((s) => {
              const ButtonIcon = iconForService(s.id);
              const isActive = s.id === activeId;
              const isUrgent = !!s.urgent;
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    buttonRefs.current[s.id] = el;
                  }}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls="service-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(s.id)}
                  className={`group flex flex-col items-start gap-3 rounded-card border p-4 text-left transition-all ${
                    isActive
                      ? isUrgent
                        ? "border-signal bg-signal/[0.04] shadow-soft"
                        : "border-olive bg-olive/[0.05] shadow-soft"
                      : "border-line bg-bg hover:border-olive/40 hover:bg-olive/[0.02]"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                      isUrgent
                        ? isActive
                          ? "bg-signal text-bg"
                          : "bg-signal/10 text-signal"
                        : isActive
                          ? "bg-olive text-bg"
                          : "bg-olive/10 text-olive"
                    }`}
                  >
                    <ButtonIcon className="h-6 w-6" />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="font-display text-[0.98rem] font-600 leading-tight text-ink">
                      {s.label}
                    </span>
                    <span
                      className={`text-[0.78rem] ${
                        isUrgent ? "text-signal" : "text-olive-d/80"
                      }`}
                    >
                      {s.short}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Selected service panel */}
        <motion.div
          key={active.id}
          id="service-panel"
          role="tabpanel"
          aria-labelledby={active.id}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-7 grid gap-7 rounded-card border p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr] ${
            active.urgent
              ? "border-signal/35 bg-signal/[0.03]"
              : "border-line bg-bg"
          }`}
        >
          <div>
            <div className="flex items-center gap-3">
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                  active.urgent
                    ? "bg-signal text-bg"
                    : "bg-olive text-bg"
                }`}
              >
                <Icon className="h-7 w-7" />
              </span>
              <div>
                <p
                  className={`text-eyebrow uppercase ${
                    active.urgent ? "text-signal" : "text-olive"
                  }`}
                >
                  {active.short}
                </p>
                <h3 className="font-display text-xl font-600 leading-tight text-ink">
                  {active.label}
                </h3>
              </div>
            </div>

            <p className="mt-5 text-[1.02rem] leading-relaxed text-ink/80">
              {active.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {active.bring.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 text-[0.95rem] text-ink/75"
                >
                  <span
                    className={`mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full ${
                      active.urgent ? "bg-signal" : "bg-olive"
                    }`}
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 self-start rounded-card border border-line bg-panel p-5">
            <p className="text-eyebrow uppercase text-ink/55">Reach us now</p>

            {active.urgent ? (
              <a
                href={telLink}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-signal px-5 py-3 font-500 text-bg shadow-soft transition-colors hover:bg-signal/90"
              >
                <Phone className="h-4 w-4" />
                Call casualty now
              </a>
            ) : (
              <a
                href={waLink(active.waMessage ?? "Hi Olive Health Care")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-olive px-5 py-3 font-500 text-bg shadow-soft transition-colors hover:bg-olive-d"
              >
                <MessageCircle className="h-4 w-4" />
                Message on WhatsApp
              </a>
            )}

            <a
              href={active.action === "call" ? telLink : telLink}
              className="inline-flex items-center justify-between rounded-full border border-line bg-bg px-5 py-2.5 text-sm font-500 text-ink transition-colors hover:border-olive hover:text-olive"
            >
              <span className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Or call +91 94009 90201
              </span>
              <ArrowRight className="h-4 w-4 opacity-60" />
            </a>

            <p className="text-[0.78rem] leading-relaxed text-ink/55">
              {active.urgent
                ? "For life threatening emergencies, call immediately. The casualty desk and a doctor on duty are always at the centre."
                : "We typically respond on WhatsApp during the day. For urgent matters, please call."}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

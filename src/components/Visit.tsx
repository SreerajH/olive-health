import { Phone, MessageCircle, MapPin, Navigation, Clock } from "lucide-react";
import Reveal from "./Reveal";
import { clinic, fullAddress, telLink, waDefault } from "@/lib/clinic";

export default function Visit() {
  return (
    <section id="visit" className="border-t border-line bg-panel">
      <div className="mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <Reveal className="flex flex-col">
            <p className="text-eyebrow uppercase text-olive">Visit us</p>
            <h2 className="mt-2 font-display text-[2rem] font-700 leading-tight tracking-tight text-ink sm:text-[2.4rem]">
              On Chilanka Beach Road,
              <br />
              open every hour.
            </h2>

            <div className="mt-7 rounded-card border border-line bg-bg p-6">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-signal" />
                <div>
                  <p className="font-display font-600 text-ink">
                    {clinic.hours.summary}
                  </p>
                  <p className="text-sm text-ink/65">{clinic.hours.detail}</p>
                </div>
              </div>

              <div className="mt-5 border-t border-line pt-5">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-olive" />
                  <span className="text-[0.98rem] leading-relaxed text-ink/80">
                    {fullAddress}
                  </span>
                </p>
              </div>

              <div className="mt-5 border-t border-line pt-5">
                <p className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-olive" />
                  <span className="text-[0.98rem] text-ink/80">
                    {clinic.phone.display}
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={telLink}
                className="inline-flex items-center gap-2 rounded-full bg-olive px-5 py-3 text-sm font-500 text-bg shadow-soft transition-colors hover:bg-olive-d"
              >
                <Phone className="h-4 w-4" />
                Call now
              </a>
              <a
                href={waDefault}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-5 py-3 text-sm font-500 text-ink transition-colors hover:border-olive hover:text-olive"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={clinic.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-5 py-3 text-sm font-500 text-ink transition-colors hover:border-olive hover:text-olive"
              >
                <Navigation className="h-4 w-4" />
                Directions
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="flex flex-col">
            <div className="overflow-hidden rounded-card border border-line shadow-soft">
              <iframe
                src={clinic.mapsSrc}
                title={`Map showing ${clinic.name}, Vatanapally`}
                width="100%"
                height="420"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full"
              />
            </div>
            <p className="mt-3 text-sm text-ink/55">
              Free parking available. Auto rickshaws and local buses stop on
              Chilanka Beach Road.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

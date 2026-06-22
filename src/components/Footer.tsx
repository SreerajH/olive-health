import Logo from "./Logo";
import { clinic, fullAddress, services, telLink, waDefault } from "@/lib/clinic";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto grid max-w-content gap-10 px-5 py-12 sm:px-8 sm:py-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/65">
            A 24 hour community health centre on Chilanka Beach Road,
            Vatanapally. Casualty, lab tests, pharmacy, eye care and general
            consultations, every hour of every day.
          </p>
        </div>

        <div>
          <p className="text-eyebrow uppercase text-ink/55">Services</p>
          <ul className="mt-3 space-y-2 text-sm text-ink/75">
            {services.map((s) => (
              <li key={s.id}>
                <a href="#services" className="hover:text-olive">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-eyebrow uppercase text-ink/55">Visit</p>
          <p className="mt-3 text-sm leading-relaxed text-ink/75">
            {fullAddress}
          </p>
          <p className="mt-2 text-sm text-ink/75">
            <span className="text-signal">●</span> {clinic.hours.summary} ·{" "}
            {clinic.hours.detail}
          </p>
        </div>

        <div>
          <p className="text-eyebrow uppercase text-ink/55">Reach us</p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <a href={telLink} className="text-ink hover:text-olive">
              {clinic.phone.display}
            </a>
            <a
              href={waDefault}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink hover:text-olive"
            >
              Message on WhatsApp
            </a>
            <a
              href={clinic.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink hover:text-olive"
            >
              Get directions
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-2 px-5 py-5 text-xs text-ink/50 sm:flex-row sm:items-center sm:px-8">
          <p>
            © {new Date().getFullYear()} {clinic.name}. All rights reserved.
          </p>
          <p>
            {clinic.nameMalayalam} ·{" "}
            <span className="text-ink/40">Vatanapally, Thrissur, Kerala</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

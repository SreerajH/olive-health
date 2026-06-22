import { MessageCircle, Phone, Navigation } from "lucide-react";
import { clinic, waDefault, telLink } from "@/lib/clinic";

export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg/95 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-3 divide-x divide-line">
        <a
          href={telLink}
          className="flex flex-col items-center gap-1 py-2.5 text-xs font-500 text-ink"
        >
          <Phone className="h-5 w-5 text-olive" />
          Call
        </a>
        <a
          href={waDefault}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-2.5 text-xs font-500 text-ink"
        >
          <MessageCircle className="h-5 w-5 text-olive" />
          WhatsApp
        </a>
        <a
          href={clinic.mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-2.5 text-xs font-500 text-ink"
        >
          <Navigation className="h-5 w-5 text-olive" />
          Directions
        </a>
      </div>
    </div>
  );
}

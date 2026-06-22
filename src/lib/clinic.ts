export const clinic = {
  name: "Olive Health Care",
  shortName: "Olive Health Care",
  nameMalayalam: "ഒലീവ് ഹെൽത്ത് കെയർ",
  tagline: "Care, any hour. Close to home.",
  taglineMalayalam: "എപ്പോഴും തുറന്നിരിക്കുന്നു. നിങ്ങളുടെ അരികിൽ.",
  locality: "Vatanapally, Thrissur",
  url: "https://olivehealthcare.in",
  rating: "4.5",
  reviewCount: "335",
  phone: { display: "+91 94009 90201", tel: "+919400990201" },
  whatsapp: "919400990201",
  address: {
    line1: "Chilanka Beach Road",
    line2: "Vatanapally",
    locality: "Thrissur",
    region: "Kerala",
    postalCode: "680569",
    country: "IN",
  },
  geo: {
    latitude: 10.4253,
    longitude: 76.0125,
  },
  hours: {
    summary: "Open 24 hours",
    detail: "Every day, including Sundays and public holidays.",
  },
  payments: "Credit cards, Debit cards, NFC",
  accessibility: [
    "Wheelchair accessible car park",
    "Wheelchair accessible entrance",
    "Wheelchair accessible seating",
    "Wheelchair accessible toilet",
    "Gender neutral toilets",
    "Nursing room for children",
  ],
  mapsSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15328865.00527591!2d68.45918885189758!3d20.28375847115728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba78d346e6b1533%3A0x6ecd6a1ccd6b5751!2sOlive%20Health%20Care!5e0!3m2!1sen!2sin!4v1782128304062!5m2!1sen!2sin",
  mapsLink:
    "https://www.google.com/maps/dir/?api=1&destination=Olive+Health+Care+Chilanka+Beach+Road+Vatanapally+Thrissur",
} as const;

export const fullAddress = `${clinic.address.line1}, ${clinic.address.line2}, ${clinic.address.locality}, ${clinic.address.region} ${clinic.address.postalCode}`;

export const waLink = (text: string) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;

export const waDefault = waLink(
  "Hi Olive Health Care, I would like some information. My name is __ and I am looking for __."
);

export const telLink = `tel:${clinic.phone.tel}`;

/* ------------------------------------------------------------------ */
/* Service navigator — the signature element. Real services only.      */
/* ------------------------------------------------------------------ */

export type ServiceId =
  | "emergency"
  | "lab"
  | "pharmacy"
  | "eye"
  | "general";

export type Service = {
  id: ServiceId;
  label: string;
  short: string;
  /** Plain description for the selected state. */
  description: string;
  /** Short bullet list of what to bring or expect. */
  bring: string[];
  /** Primary action label. */
  action: "call" | "whatsapp";
  /** Pre-filled WhatsApp message (when action is 'whatsapp'). */
  waMessage?: string;
  /** Whether this is the urgent / emergency card (signal red). */
  urgent?: boolean;
};

export const services: Service[] = [
  {
    id: "emergency",
    label: "Emergency / Casualty",
    short: "Open 24 hours",
    description:
      "Round the clock casualty care for accidents, sudden illness, and urgent medical needs. Walk in any hour, every day.",
    bring: [
      "Bring any current medicines or prescriptions if possible.",
      "For an ambulance or guidance on the way, call us now.",
    ],
    action: "call",
    urgent: true,
  },
  {
    id: "lab",
    label: "Lab tests + Home collection",
    short: "We come to you",
    description:
      "Routine and specialised lab tests at the centre, with reliable home sample collection for those who cannot travel. Results delivered without delay.",
    bring: [
      "Mention the test name and your preferred time on WhatsApp.",
      "Fasting tests are best collected in the morning.",
    ],
    action: "whatsapp",
    waMessage:
      "Hi Olive Health Care, I would like to book a lab test with home sample collection. My name is __, the test is __, and my address is __.",
  },
  {
    id: "pharmacy",
    label: "Pharmacy",
    short: "In-house, all hours",
    description:
      "An in-house pharmacy with everyday medicines and prescription drugs, open the same hours as the centre, so urgent refills are covered at any hour.",
    bring: [
      "Send a photo of the prescription on WhatsApp for a quick stock check.",
      "Card and NFC payments accepted.",
    ],
    action: "whatsapp",
    waMessage:
      "Hi Olive Health Care, I would like to check pharmacy stock. The medicine is __ (prescription photo attached).",
  },
  {
    id: "eye",
    label: "Eye care / Optometry",
    short: "Thorough checkups",
    description:
      "Eye checkups and optometry with a named optometrist on site. Modern equipment, careful examinations, friendly staff.",
    bring: [
      "Bring your current glasses or contact lenses.",
      "Mention any vision changes you have noticed.",
    ],
    action: "whatsapp",
    waMessage:
      "Hi Olive Health Care, I would like to book an eye checkup. My name is __ and my preferred time is __.",
  },
  {
    id: "general",
    label: "General checkup",
    short: "Consultations and health checks",
    description:
      "General health checkups and consultations with qualified doctors. Quick service, minimal waiting, clear explanations.",
    bring: [
      "Bring any recent reports or medicine lists.",
      "WhatsApp us with your preferred time and we will confirm.",
    ],
    action: "whatsapp",
    waMessage:
      "Hi Olive Health Care, I would like to book a general checkup. My name is __ and my preferred time is __.",
  },
];

/* ------------------------------------------------------------------ */
/* Reviews — real, lightly paraphrased, positive only.                 */
/* ------------------------------------------------------------------ */

export const reviews = [
  {
    quote:
      "A very pleasant experience. Friendly, attentive, professional staff. The doctors explained everything clearly. Clean, well maintained facilities, quick service, minimal waiting.",
    name: "Devika Devu",
  },
  {
    quote:
      "Their home collection really helped us. My parents could not go out for checkups, so their team came every week, on time, and gave results without delay. Professional and reliable.",
    name: "Nafiya Haris",
  },
  {
    quote:
      "Thorough and professional eye care. Modern facilities, friendly staff, great service.",
    name: "Nahas Basheer",
  },
];

export const trustChips = [
  `${clinic.rating} ★ · ${clinic.reviewCount}+ Google reviews`,
  "24 hour casualty",
  "Home sample collection",
  "Wheelchair accessible",
];

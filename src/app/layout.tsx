import type { Metadata } from "next";
import { Hanken_Grotesk, Inter, Noto_Sans_Malayalam } from "next/font/google";
import "./globals.css";
import { clinic, fullAddress, services } from "@/lib/clinic";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const malayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  variable: "--font-malayalam",
  weight: ["400", "500", "600"],
  display: "swap",
});

const description =
  "Olive Health Care is a 24 hour community health centre in Vatanapally, Thrissur. Casualty, lab tests with home sample collection, pharmacy, eye care and general consultations. Open every hour, every day. 4.5 stars from 335+ Google reviews.";

export const metadata: Metadata = {
  metadataBase: new URL(clinic.url),
  title: {
    default:
      "Olive Health Care — 24 hour community health centre, Vatanapally, Thrissur",
    template: "%s · Olive Health Care",
  },
  description,
  keywords: [
    "Olive Health Care",
    "24 hour clinic Vatanapally",
    "casualty Thrissur",
    "home sample collection Thrissur",
    "lab tests Vatanapally",
    "pharmacy Vatanapally",
    "eye care optometry Thrissur",
    "community health centre Kerala",
  ],
  authors: [{ name: clinic.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: clinic.url,
    siteName: clinic.name,
    title: "Olive Health Care — Care, any hour. Close to home.",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Olive Health Care, Vatanapally, Thrissur",
    description,
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hospital",
  "@id": `${clinic.url}/#facility`,
  name: clinic.name,
  description,
  url: clinic.url,
  telephone: "+91-94009-90201",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Chilanka Beach Road, Vatanapally",
    addressLocality: "Thrissur",
    addressRegion: "Kerala",
    postalCode: "680569",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: clinic.geo.latitude,
    longitude: clinic.geo.longitude,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: clinic.rating,
    reviewCount: clinic.reviewCount,
    bestRating: "5",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  availableService: services.map((s) => ({
    "@type": "MedicalProcedure",
    name: s.label,
  })),
  areaServed: ["Vatanapally", "Thrissur", "Kerala"],
  isAcceptingNewPatients: true,
  paymentAccepted: "Credit Card, Debit Card, NFC",
  address_full: fullAddress,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${hanken.variable} ${inter.variable} ${malayalam.variable} bg-bg font-body text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

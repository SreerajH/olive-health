/**
 * Custom olive line icons for the service navigator.
 * Hand-drawn, single-weight strokes. Renders in currentColor so the
 * Emergency card can flip them to signal red.
 */

type IconProps = { className?: string };

export function EmergencyIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M16 4 4 22h8l-2 6 12-16h-8l2-8Z" />
    </svg>
  );
}

export function LabIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M12 4h8" />
      <path d="M13 4v9.4L7 25a3 3 0 0 0 2.6 4.5h12.8A3 3 0 0 0 25 25l-6-11.6V4" />
      <path d="M10.5 19h11" />
    </svg>
  );
}

export function PharmacyIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="6" y="12" width="20" height="10" rx="5" />
      <path d="M16 12v10" />
      <path d="M6 9h20" />
      <path d="M11 9V6h10v3" />
    </svg>
  );
}

export function EyeIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M2 16s5-8 14-8 14 8 14 8-5 8-14 8S2 16 2 16Z" />
      <circle cx="16" cy="16" r="3.6" />
    </svg>
  );
}

export function GeneralIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M16 4a5 5 0 0 1 5 5v3a5 5 0 0 1-10 0V9a5 5 0 0 1 5-5Z" />
      <path d="M9 17v3a7 7 0 0 0 14 0v-3" />
      <path d="M23 20v2a3 3 0 0 0 3 3" />
      <circle cx="26" cy="26" r="1.8" />
    </svg>
  );
}

export function HomeCollectionIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M4 14 16 5l12 9" />
      <path d="M7 13v13h18V13" />
      <path d="M14 19h4M16 17v4" />
    </svg>
  );
}

export function iconForService(id: string) {
  switch (id) {
    case "emergency":
      return EmergencyIcon;
    case "lab":
      return LabIcon;
    case "pharmacy":
      return PharmacyIcon;
    case "eye":
      return EyeIcon;
    case "general":
      return GeneralIcon;
    default:
      return GeneralIcon;
  }
}

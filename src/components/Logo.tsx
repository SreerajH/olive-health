export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 leading-none">
      <span
        aria-hidden
        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-olive text-bg shadow-soft"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M12 3.2c-3.3 0-6.4 2.6-7.5 6.1-.5 1.6-.4 3.4.5 4.9 1.6 2.8 4.7 3.7 7.3 3.6 1.5 0 3-.4 4.3-1.2 2-1.3 3-3.5 2.9-5.7-.2-3.9-3.3-7.7-7.5-7.7z"
            fill="currentColor"
            opacity="0.95"
          />
          <path
            d="M12 6.5c-1.7 1.6-3.2 4-3.8 7.1-.2 1 .1 2 .5 2.7"
            stroke="#FBFCF8"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-display text-[1.02rem] font-600 tracking-tight text-ink">
          Olive Health Care
        </span>
        {!compact && (
          <span className="font-malayalam text-[0.72rem] text-ink/55">
            ഒലീവ് ഹെൽത്ത് കെയർ
          </span>
        )}
      </span>
    </span>
  );
}

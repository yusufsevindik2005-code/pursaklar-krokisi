type LogoProps = { className?: string };

/** Simplified Outlook mark: blue tile with a light panel and a white ring. */
export const OutlookLogo = ({ className = "h-5 w-5" }: LogoProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
    <rect x="2" y="4" width="20" height="16" rx="3" fill="#0A64AD" />
    <rect x="12.5" y="7" width="8" height="10" rx="1.6" fill="#28A8EA" />
    <circle cx="9.5" cy="12" r="3.6" fill="none" stroke="#ffffff" strokeWidth="2.2" />
  </svg>
);

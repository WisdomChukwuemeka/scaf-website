// All icons: small line drawings (SVG) used across the site.
// Each icon is one function named after what it shows, and they all share
// the same base drawing style below.
function base({ className = "h-6 w-6", children }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function ShieldIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  });
}

export function HeartIcon({ className }) {
  return base({
    className,
    children: (
      <path d="M12 20.5C7 16.5 3 13.3 3 9.3 3 6.4 5.2 4.5 7.7 4.5c1.7 0 3.3.9 4.3 2.4 1-1.5 2.6-2.4 4.3-2.4 2.5 0 4.7 1.9 4.7 4.8 0 4-4 7.2-9 11.2z" />
    ),
  });
}

export function ScaleIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="M12 3v18" />
        <path d="M5 7h14" />
        <path d="M7 7l-2.5 5a2.8 2.8 0 0 0 5 0L7 7z" />
        <path d="M17 7l-2.5 5a2.8 2.8 0 0 0 5 0L17 7z" />
        <path d="M8 21h8" />
      </>
    ),
  });
}

export function BookIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z" />
        <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
      </>
    ),
  });
}

export function PhoneIcon({ className }) {
  return base({
    className,
    children: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z" />
    ),
  });
}

export function MailIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </>
    ),
  });
}

export function MapPinIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  });
}

export function MenuIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="M4 6h16" />
        <path d="M4 12h16" />
        <path d="M4 18h16" />
      </>
    ),
  });
}

export function CloseIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </>
    ),
  });
}

export function ArrowRightIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
  });
}

export function CheckIcon({ className }) {
  return base({
    className,
    children: <path d="M20 6 9 17l-5-5" />,
  });
}

export function AlertIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </>
    ),
  });
}

export function UsersIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9.5" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.9" />
        <path d="M15.5 3.1a4 4 0 0 1 0 7.8" />
      </>
    ),
  });
}

export function HomeIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10z" />
        <path d="M9 22V12h6v10" />
      </>
    ),
  });
}

export function HandHeartIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="M12 20.5C7 16.5 3 13.3 3 9.3 3 6.4 5.2 4.5 7.7 4.5c1.7 0 3.3.9 4.3 2.4 1-1.5 2.6-2.4 4.3-2.4 2.5 0 4.7 1.9 4.7 4.8 0 4-4 7.2-9 11.2z" />
        <path d="M12 21s-4-2.5-6-4.5" />
      </>
    ),
  });
}

export function MegaphoneIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="m3 11 18-5v12L3 14v-3z" />
        <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
      </>
    ),
  });
}

export function EyeIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  });
}

export function BrandMarkIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="16" cy="13" r="9" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="16" cy="13" r="3.5" fill="#FF3399" />
      <path
        d="M7 26 Q16 31 25 26"
        stroke="#FF3399"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SunIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.9 4.9 1.4 1.4" />
        <path d="m17.7 17.7 1.4 1.4" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.3 17.7-1.4 1.4" />
        <path d="m19.1 4.9-1.4 1.4" />
      </>
    ),
  });
}

export function BriefcaseIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </>
    ),
  });
}

export function HeartBrokenIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="M12 20.5C7 16.5 3 13.3 3 9.3 3 6.4 5.2 4.5 7.7 4.5c1.7 0 3.3.9 4.3 2.4 1-1.5 2.6-2.4 4.3-2.4 2.5 0 4.7 1.9 4.7 4.8 0 4-4 7.2-9 11.2z" />
        <path d="M12 6.5 10.5 9l2 2.5L11 14l1.5 2" />
      </>
    ),
  });
}

export function HammerIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="M15 12l-8.5 8.5a2.12 2.12 0 1 1-3-3L12 9" />
        <path d="M17.64 15 22 10.64" />
        <path d="M20.91 11.7l-1.25-1.44c-.6-.7-.93-1.61-.93-2.51V6.5h-1.25c-.9 0-1.8-.33-2.5-.93l-1.44-1.25" />
      </>
    ),
  });
}

export function ChildIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <circle cx="12" cy="5" r="2.5" />
        <path d="M12 8v6" />
        <path d="M12 9.5 7 12" />
        <path d="M12 9.5 17 12" />
        <path d="M12 14l-3 7" />
        <path d="M12 14l3 7" />
      </>
    ),
  });
}

export function ArrowDownIcon({ className }) {
  return base({
    className,
    children: (
      <>
        <path d="M12 5v14" />
        <path d="m19 12-7 7-7-7" />
      </>
    ),
  });
}

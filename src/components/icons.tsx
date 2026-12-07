import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function base(props: IconProps) {
  return {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export function SunIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="3.4" />
      <path d="M12 2.8v2.1M12 19.1v2.1M2.8 12h2.1M19.1 12h2.1M5.5 5.5l1.5 1.5M17 17l1.5 1.5M18.5 5.5 17 7M7 17l-1.5 1.5" />
    </svg>
  );
}

export function SparkIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.2c.6 4.4 2.9 6.7 7.3 7.3-4.4.6-6.7 2.9-7.3 7.3-.6-4.4-2.9-6.7-7.3-7.3 4.4-.6 6.7-2.9 7.3-7.3Z" />
      <path d="M18.4 16.2c.25 1.8 1.15 2.7 2.95 2.95-1.8.25-2.7 1.15-2.95 2.95-.25-1.8-1.15-2.7-2.95-2.95 1.8-.25 2.7-1.15 2.95-2.95Z" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="11" cy="11" r="6.4" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function ShoppingBagIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5.5 8.5h13l-1 11.5h-11l-1-11.5Z" />
      <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
    </svg>
  );
}

export function TruckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3 7h10v9H3zM13 10h4l4 3.5V16h-8z" />
      <circle cx="7" cy="18.2" r="1.8" />
      <circle cx="17.5" cy="18.2" r="1.8" />
    </svg>
  );
}

export function HeartHandsIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 20.2S4 15.4 4 9.8A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 8 2.4c0 5.6-8 10.4-8 10.4Z" />
      <path d="M8.4 12.2h2.2l1.2-1.7 1.4 3 1.2-1.3h2.2" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m12 3.8 2.4 4.85 5.35.78-3.87 3.77.91 5.32L12 16.02l-4.79 2.5.91-5.32-3.87-3.77 5.35-.78L12 3.8Z" />
    </svg>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.2 19 6v5.6c0 4.4-2.9 7.5-7 9.2-4.1-1.7-7-4.8-7-9.2V6l7-2.8Z" />
      <path d="m8.8 12 2.2 2.2 4.4-4.4" />
    </svg>
  );
}

export function HeadsetIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 13v-1a7.5 7.5 0 0 1 15 0v1" />
      <path d="M4.5 13h3v5H5.8a1.3 1.3 0 0 1-1.3-1.3V13ZM19.5 13h-3v5h1.7a1.3 1.3 0 0 0 1.3-1.3V13Z" />
      <path d="M16.5 18v1a2.5 2.5 0 0 1-2.5 2.5h-2" />
    </svg>
  );
}

export function PackageIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m12 3 8 4.4v9.2L12 21l-8-4.4V7.4L12 3Z" />
      <path d="m4.3 7.6 7.7 4.3 7.7-4.3M12 21v-9.1" />
    </svg>
  );
}

export function GridIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="4" width="6.4" height="6.4" rx="1" />
      <rect x="13.6" y="4" width="6.4" height="6.4" rx="1" />
      <rect x="4" y="13.6" width="6.4" height="6.4" rx="1" />
      <rect x="13.6" y="13.6" width="6.4" height="6.4" rx="1" />
    </svg>
  );
}

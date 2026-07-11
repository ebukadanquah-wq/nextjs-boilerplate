import type { SVGProps } from "react";

export type IconName =
  | "compass"
  | "layers"
  | "shield"
  | "globe"
  | "award"
  | "heart"
  | "phone"
  | "mail"
  | "whatsapp"
  | "pin"
  | "arrow"
  | "check"
  | "chevron"
  | "menu"
  | "close"
  | "star";

const paths: Record<IconName, React.ReactNode> = {
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <polygon points="16 8 10 10 8 16 14 14 16 8" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3 3 8l9 5 9-5-9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16 9 5 9-5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.7 3.8 5.8 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.8-3.8-9S9.5 5.7 12 3Z" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="M9 14.5 8 21l4-2 4 2-1-6.5" />
    </>
  ),
  heart: (
    <path d="M12 20s-7-4.5-9.2-9C1.4 8.3 2.6 5 5.9 5c2 0 3.2 1.3 4.1 2.4C10.9 6.3 12.1 5 14.1 5c3.3 0 4.5 3.3 3.1 6-2.2 4.5-5.2 9-5.2 9Z" />
  ),
  phone: (
    <path d="M4 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 1-2Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z" />
      <path d="M8.5 8.5c.3 3 2 4.7 5 5 .8.1 1.3-.3 1.5-1 .1-.4 0-.7-.3-.9l-1.4-.7c-.3-.1-.6-.1-.8.2l-.4.5c-1-.5-1.7-1.2-2.2-2.2l.5-.4c.3-.2.3-.5.2-.8L10 6.6c-.2-.3-.5-.4-.9-.3-.7.2-1.1.7-1 1.5Z" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  check: <path d="m5 12 4 4 10-10" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  star: (
    <path d="m12 3 2.7 5.5 6 .9-4.4 4.2 1 6L12 16.9 6.7 19.6l1-6L3.3 9.4l6-.9L12 3Z" />
  ),
};

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

import type { AnchorHTMLAttributes, ReactNode } from "react";

interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
}

export function ExternalLink({
  href,
  children,
  className = "",
  ...props
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      className={`font-medium text-zinc-950 dark:text-zinc-50 ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { GraduationCap, LogOut, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { DynamicDashIcon } from "./icons";
import { cn, initials } from "@/lib/utils";

export type NavItem = { href: string; label: string; icon: string };

export function DashboardShell({
  items,
  title,
  user,
  children,
}: {
  items: NavItem[];
  title: string;
  user: { name?: string | null; email?: string | null; role: string };
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  const nav = (
    <nav className="flex flex-col gap-1">
      {items.map((item) => {
        const active =
          pathname === item.href ||
          (item.href !== "/dashboard" &&
            item.href !== "/admin" &&
            pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors",
              active
                ? "bg-gold/15 font-medium text-gold-dark dark:text-gold-light"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <DynamicDashIcon name={item.icon} className="h-4 w-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card p-4 md:flex">
        <Link href="/" className="mb-6 flex items-center gap-2 font-bold">
          <GraduationCap className="h-6 w-6 text-gold" />
          <span>
            DQ<span className="text-gold">-ENROLL</span>
          </span>
        </Link>
        <p className="mb-2 px-3 text-xs uppercase tracking-wide text-muted-foreground">
          {title}
        </p>
        {nav}
        <div className="mt-auto flex items-center gap-3 rounded-xl border border-border p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full gold-gradient-bg text-sm font-semibold text-black">
            {initials(user.name)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">
              {user.role}
            </p>
          </div>
          <button
            aria-label="Sign out"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="text-muted-foreground hover:text-foreground"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="flex h-16 items-center justify-between border-b border-border px-4 md:px-8">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden"
              aria-label="Toggle menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
            <h1 className="text-lg font-semibold">{title}</h1>
          </div>
          <ThemeToggle />
        </header>

        {open && (
          <div className="border-b border-border bg-card p-4 md:hidden">{nav}</div>
        )}

        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}

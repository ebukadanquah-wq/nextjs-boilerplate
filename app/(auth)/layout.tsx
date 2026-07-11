import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { SITE } from "@/lib/constants";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden gold-gradient-bg p-12 text-black lg:flex">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <GraduationCap className="h-7 w-7" />
          <span className="text-xl">DQ-ENROLL</span>
        </Link>
        <div>
          <h2 className="text-4xl font-bold leading-tight">
            Study Abroad Without Stress
          </h2>
          <p className="mt-4 max-w-md text-black/80">{SITE.description}</p>
        </div>
        <p className="text-sm text-black/70">
          © {new Date().getFullYear()} {SITE.name}
        </p>
      </div>

      <div className="relative flex items-center justify-center p-6">
        <div className="absolute right-4 top-4">
          <ThemeToggle />
        </div>
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-8 flex items-center justify-center gap-2 font-bold lg:hidden"
          >
            <GraduationCap className="h-6 w-6 text-gold" />
            <span className="text-lg">
              DQ<span className="text-gold">-ENROLL</span>
            </span>
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}

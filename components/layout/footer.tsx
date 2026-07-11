import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";
import { SITE, DESTINATIONS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 font-bold">
            <GraduationCap className="h-6 w-6 text-gold" />
            <span className="text-lg">
              DQ<span className="text-gold">-ENROLL</span>
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            {SITE.description}
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/#services">Services</Link>
            </li>
            <li>
              <Link href="/#universities">Universities</Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold">Destinations</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {DESTINATIONS.slice(0, 5).map((d) => (
              <li key={d.code}>
                {d.flag} {d.name}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gold" /> {SITE.email}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gold" /> {SITE.phone}
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-gold" /> {SITE.address}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {SITE.name}. {SITE.tagline}.
      </div>
    </footer>
  );
}

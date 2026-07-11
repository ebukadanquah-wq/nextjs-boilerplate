import type { Metadata } from "next";
import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import { SITE } from "@/lib/constants";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${SITE.name}. WhatsApp, phone, email and office address.`,
};

export default function ContactPage() {
  const items = [
    { icon: Phone, label: "Phone (NG)", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
    { icon: Phone, label: "Phone (UAE)", value: "+971 58 819 4103", href: "tel:+971588194103" },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: SITE.phone,
      href: `https://wa.me/${SITE.whatsapp.replace(/[^0-9]/g, "")}`,
    },
    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: "Address", value: SITE.address },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold md:text-5xl">
          Let&apos;s <span className="gold-gradient-text">talk</span>
        </h1>
        <p className="mt-4 text-muted-foreground">
          Have a question about studying abroad? Reach out and our advisors will
          get back to you.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((it) => {
              const Icon = it.icon;
              const content = (
                <div className="flex items-start gap-3 rounded-2xl border border-border p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold-dark dark:text-gold-light">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{it.label}</p>
                    <p className="font-medium">{it.value}</p>
                  </div>
                </div>
              );
              return it.href ? (
                <a key={it.label} href={it.href} target="_blank" rel="noopener noreferrer">
                  {content}
                </a>
              ) : (
                <div key={it.label}>{content}</div>
              );
            })}
          </div>
          <div className="overflow-hidden rounded-2xl border border-border">
            <iframe
              title="DQ-ENROLL location"
              src={SITE.mapEmbed}
              width="100%"
              height="300"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0"
            />
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}

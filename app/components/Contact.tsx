"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "../lib/content";
import { Icon, type IconName } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const CONTACT_METHODS: {
  icon: IconName;
  label: string;
  value: string;
  href: string;
}[] = [
  { icon: "whatsapp", label: "WhatsApp", value: CONTACT.whatsapp, href: CONTACT.whatsappHref },
  { icon: "phone", label: "Phone", value: CONTACT.phone, href: CONTACT.phoneHref },
  { icon: "mail", label: "Email", value: CONTACT.email, href: CONTACT.emailHref },
  { icon: "pin", label: "Office", value: CONTACT.address, href: "#" },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const destination = String(data.get("destination") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(`New enquiry from ${name || "a prospective student"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPreferred destination: ${destination}\n\n${message}`,
    );
    // Open the user's mail client pre-filled — no backend required.
    window.location.href = `${CONTACT.emailHref}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    form.reset();
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title={
          <>
            Start your journey <span className="text-gradient-gold">today</span>
          </>
        }
        description="Book a free consultation and let's map out your path to studying abroad."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        {/* Contact details */}
        <Reveal className="space-y-4">
          {CONTACT_METHODS.map((m) => {
            const clickable = m.href !== "#";
            const inner = (
              <>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-background text-gold">
                  <Icon name={m.icon} size={20} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-muted">
                    {m.label}
                  </span>
                  <span className="block text-sm font-medium">{m.value}</span>
                </span>
              </>
            );
            return clickable ? (
              <a
                key={m.label}
                href={m.href}
                target={m.icon === "whatsapp" ? "_blank" : undefined}
                rel={m.icon === "whatsapp" ? "noopener noreferrer" : undefined}
                className="flex items-center gap-4 rounded-2xl border border-border bg-surface/50 p-4 transition-colors hover:border-gold/40 hover:bg-surface"
              >
                {inner}
              </a>
            ) : (
              <div
                key={m.label}
                className="flex items-center gap-4 rounded-2xl border border-border bg-surface/50 p-4"
              >
                {inner}
              </div>
            );
          })}

          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-2xl border border-gold/40 bg-gold/10 p-4 text-sm font-semibold text-gold transition-colors hover:bg-gold/20"
          >
            <Icon name="whatsapp" size={20} />
            Chat with us on WhatsApp
          </a>
        </Reveal>

        {/* Form */}
        <Reveal delayIndex={1}>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-surface/50 p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" name="name" placeholder="Jane Doe" required />
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="jane@example.com"
                required
              />
            </div>
            <div className="mt-4">
              <label
                htmlFor="destination"
                className="mb-1.5 block text-sm font-medium"
              >
                Preferred destination
              </label>
              <select
                id="destination"
                name="destination"
                defaultValue=""
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold"
              >
                <option value="" disabled>
                  Select a country
                </option>
                {[
                  "United States",
                  "Canada",
                  "Germany",
                  "United Kingdom",
                  "Australia",
                  "New Zealand",
                  "Ireland",
                  "Not sure yet",
                ].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-4">
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell us about your study goals..."
                className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-gold"
              />
            </div>
            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-soft to-gold-deep px-6 py-3.5 text-sm font-semibold text-black shadow-[0_0_24px_rgba(212,175,55,0.3)] transition-transform hover:scale-[1.02]"
            >
              Send message
              <Icon name="arrow" size={18} />
            </button>
            {submitted && (
              <p className="mt-4 text-center text-sm text-gold">
                Thanks! Your email client should now open with your message ready
                to send.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
};

function Field({ label, name, type = "text", placeholder, required }: FieldProps) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-gold"
      />
    </div>
  );
}

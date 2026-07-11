import type { Metadata } from "next";
import { CalendarClock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { AppointmentForm } from "./appointment-form";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description: "Book a free consultation with a DQ-ENROLL advisor.",
};

// Phase 2 scaffold: appointment booking.
// TODO: integrate Zoom/Google Meet link generation, calendar availability,
// email/SMS reminders, and staff assignment. See README roadmap.
export default function AppointmentsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/15 text-gold-dark dark:text-gold-light">
          <CalendarClock className="h-7 w-7" />
        </div>
        <h1 className="mt-4 text-4xl font-bold">
          Book a <span className="gold-gradient-text">free consultation</span>
        </h1>
        <p className="mt-4 text-muted-foreground">
          Request a session with an advisor. We&apos;ll confirm your slot by
          email with a video-call link.
        </p>
      </div>

      <Card className="mt-10">
        <CardContent className="pt-6">
          <AppointmentForm />
        </CardContent>
      </Card>
    </div>
  );
}

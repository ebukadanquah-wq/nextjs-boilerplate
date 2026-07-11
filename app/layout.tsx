import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://dq-enroll.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DQ-ENROLL | Study Abroad Without Stress",
    template: "%s | DQ-ENROLL",
  },
  description:
    "DQ-ENROLL helps students secure admission into world-class universities with personalized guidance from application to visa approval.",
  keywords: [
    "study abroad",
    "university admission",
    "student visa",
    "scholarships",
    "education consultancy",
    "DQ-ENROLL",
    "study in USA",
    "study in Canada",
    "study in UK",
    "study in Germany",
  ],
  authors: [{ name: "DQ-ENROLL" }],
  creator: "DQ-ENROLL",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "DQ-ENROLL",
    title: "DQ-ENROLL | Study Abroad Without Stress",
    description:
      "Personalized guidance from application to visa approval. Secure admission into world-class universities with DQ-ENROLL.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DQ-ENROLL | Study Abroad Without Stress",
    description:
      "Personalized guidance from application to visa approval. Secure admission into world-class universities with DQ-ENROLL.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}

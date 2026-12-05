import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFrame } from "@/components/site-frame";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://andre-llms.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Andre.llms | Intelligent Digital Solutions & Business Systems",
    template: "%s | Andre.llms",
  },
  description:
    "Andre LLMS helps businesses improve digital experiences, connect software systems and automate repeatable work through practical digital solutions.",
  applicationName: "Andre.llms",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Andre.llms",
    title: "Andre.llms | Intelligent Digital Solutions & Business Systems",
    description:
      "Practical website improvements, workflow automation and connected digital systems for businesses.",
    locale: "en",
  },
  twitter: {
    card: "summary",
    title: "Andre.llms | Intelligent Digital Solutions & Business Systems",
    description:
      "Practical website improvements, workflow automation and connected digital systems for businesses.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}

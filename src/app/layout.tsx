import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFrame } from "@/components/site-frame";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Website Improvements & Workflow Automation | Andre LLMS",
    template: "%s | Andre LLMS",
  },
  description: "Andre LLMS is an independent digital studio helping businesses improve websites, automate repeatable workflows and connect everyday software through clearly scoped digital projects.",
  applicationName: "Andre LLMS",
  icons: {
    icon: [
      { url: "/brand/favicon-dark.png", type: "image/png", media: "(prefers-color-scheme: dark)" },
      { url: "/brand/favicon-light.png", type: "image/png", media: "(prefers-color-scheme: light)" },
    ],
    shortcut: ["/brand/favicon-dark.png"],
    apple: "/brand/apple-touch-icon.png",
  },
  verification: {
    google: "KvVhq5XqLUyWi36D1zrhnbWONoubOYakCmfOD6WiY1I",
  },
  openGraph: {
    type: "website",
    siteName: "Andre LLMS",
    title: "Website Improvements & Workflow Automation | Andre LLMS",
    description: "Practical website improvements, workflow automation and connected digital systems for businesses.",
    locale: "en",
  },
  twitter: {
    card: "summary",
    title: "Website Improvements & Workflow Automation | Andre LLMS",
    description: "Practical website improvements, workflow automation and connected digital systems for businesses.",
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
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}

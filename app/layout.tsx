import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/content/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Recovery PT & Wellness | Physical Therapy in North Texas",
    template: "%s | Recovery PT & Wellness",
  },
  description:
    "Evidence-informed physical therapy, rehabilitation and wellness services serving McKinney, Princeton, Allen and surrounding North Texas communities.",
  metadataBase: new URL(siteConfig.domain),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.domain,
    siteName: siteConfig.brandName,
    title: "Recovery PT & Wellness | Physical Therapy in North Texas",
    description:
      "Evidence-informed physical therapy, rehabilitation and wellness services serving McKinney, Princeton, Allen and surrounding North Texas communities.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Recovery PT & Wellness | Physical Therapy in North Texas",
    description:
      "Evidence-informed physical therapy, rehabilitation and wellness services serving McKinney, Princeton, Allen and surrounding North Texas communities.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon/favicon.ico" sizes="any" />
        <link
          rel="apple-touch-icon"
          href="/favicon/apple-touch-icon.png"
        />
        <link rel="manifest" href="/favicon/site.webmanifest" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { FlightHeader } from "@/interface/FlightHeader";
import { DeckFooter } from "@/interface/DeckFooter";
import { flightConfig } from "@/engine/config";

const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(flightConfig.url),
  title: {
    default: `${flightConfig.name} — UK Online Casino Reviews`,
    template: `%s · ${flightConfig.name}`,
  },
  description: flightConfig.description,
  applicationName: flightConfig.name,
  keywords: [
    "UK online casinos",
    "casino welcome offers",
    "UKGC licensed casinos",
    "casino reviews UK",
    "bonus spins",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: flightConfig.url,
    siteName: flightConfig.name,
    title: `${flightConfig.name} — UK Online Casino Reviews`,
    description: flightConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${flightConfig.name} — UK Online Casino Reviews`,
    description: flightConfig.description,
  },
  robots: { index: true, follow: true },
  category: "entertainment",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${space.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-hidden">
        <FlightHeader />
        <main className="flex-1">{children}</main>
        <DeckFooter />
      </body>
    </html>
  );
}

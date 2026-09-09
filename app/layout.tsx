import type { Metadata } from "next";
import { Lora, DM_Sans } from "next/font/google";
import { Header, Footer } from "@/components/site-chrome";
import { site } from "@/lib/site";
import "./globals.css";
const lora = Lora({ variable: "--font-heading", subsets: ["latin"], display: "swap", weight: ["400", "500", "600"], style: ["normal", "italic"] });
const dmSans = DM_Sans({ variable: "--font-body", subsets: ["latin"], display: "swap" });
export const metadata: Metadata = { metadataBase: new URL(site.url), title: { default: `${site.name} | Software Engineer`, template: `%s | ${site.name}` }, description: site.description, authors: [{ name: site.name }] };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${lora.variable} ${dmSans.variable}`}><body><a className="skip-link" href="#main">Skip to content</a><Header />{children}<Footer /></body></html>;
}

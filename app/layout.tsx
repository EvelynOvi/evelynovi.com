import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header, Footer } from "@/components/site-chrome";
import { site } from "@/lib/site";
import "./globals.css";
const lora = localFont({
  src: [
    { path: "./fonts/lora/Lora-Variable.ttf", weight: "400 700", style: "normal" },
    { path: "./fonts/lora/Lora-Italic-Variable.ttf", weight: "400 700", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const dmSans = localFont({
  src: "./fonts/dm-sans/DMSans-Variable.ttf",
  weight: "100 1000",
  style: "normal",
  variable: "--font-body",
  display: "swap",
  adjustFontFallback: "Arial",
});
export const metadata: Metadata = { metadataBase: new URL(site.url), title: { default: `${site.name} | Software Engineer`, template: `%s | ${site.name}` }, description: site.description, authors: [{ name: site.name }] };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${lora.variable} ${dmSans.variable}`}><body><a className="skip-link" href="#main">Skip to content</a><div className="site-frame"><Header /><div className="site-content">{children}<Footer /></div></div></body></html>;
}

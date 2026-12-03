import { Anton, Inter, UnifrakturMaguntia, Manufacturing_Consent } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const unifraktur = UnifrakturMaguntia({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-unifraktur",
  display: "swap",
});

const manufacturingConsent = Manufacturing_Consent({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-manufacturing-consent",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://therumbleband.com"),
  title: {
    default: "The Rumble, Ft. Big Chief Joseph Boudreaux Jr.",
    template: "%s · The Rumble",
  },
  description:
    "The Rumble is a three-time Grammy-nominated New Orleans band led by Big Chief Joseph Boudreaux Jr., blending Mardi Gras Indian funk, brass band traditions, jazz, and hip-hop. New album Ain't No Dying is nominated for Best Regional Roots Music Album.",
  openGraph: {
    title: "The Rumble, Ft. Big Chief Joseph Boudreaux Jr.",
    description:
      "Three-time Grammy-nominated New Orleans Mardi Gras Indian funk. New album Ain't No Dying nominated for Best Regional Roots Music Album.",
    type: "website",
    // GRAMMY voting season: every page's link preview shows the nomination
    // graphic (the band is texting the URL to voters). Swap back to
    // "/images/band/noe-studio-green.jpg" after the 69th GRAMMY Awards.
    images: [{ url: "/images/grammy/og-grammy-nominee.jpg", width: 1800, height: 945, alt: "The Rumble, 69th GRAMMY Awards nominee for Best Regional Roots Music Album, Ain't No Dying" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  themeColor: "#0a0a0b",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable} ${unifraktur.variable} ${manufacturingConsent.variable}`}>
      <body>{children}</body>
    </html>
  );
}

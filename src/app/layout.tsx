import type { Metadata } from "next";
import localFont from "next/font/local";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from '@clerk/nextjs';

// PP Mori — primary sans-serif (UI, body, bold display)
const ppMori = localFont({
  variable: "--font-sans",
  display: "swap",
  src: [
    { path: "../../public/fonts/PPMori-Extralight.woff2", weight: "100", style: "normal" },
    { path: "../../public/fonts/PPMori-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/PPMori-RegularItalic.woff2", weight: "400", style: "italic" },
    { path: "../../public/fonts/PPMori-SemiBold.woff2", weight: "600", style: "normal" },
  ],
});

// Nib Pro — editorial serif (logo, headline accents, display italics)
const nibPro = localFont({
  variable: "--font-serif",
  display: "swap",
  src: [
    { path: "../../public/fonts/NibPro-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/NibPro-Italic.woff2", weight: "400", style: "italic" },
    { path: "../../public/fonts/NibPro-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/NibPro-Bold.woff2", weight: "700", style: "normal" },
  ],
});

// Playfair Display — brand wordmark (BLOPPY logo in navbar)
const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bloppy — Your Everyday AI Sidekick",
  description:
    "Bloppy is your everyday AI sidekick. Discover 100+ prompt templates for Marketers, Founders, Admins, and Creators. Work smarter, not harder.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${ppMori.variable} ${nibPro.variable} ${playfair.variable}`} suppressHydrationWarning>
        <body suppressHydrationWarning>{children}</body>
      </html>
    </ClerkProvider>
  );
}

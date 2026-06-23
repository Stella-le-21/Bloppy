import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "Premium Branding for B2B Tech Scaleups | SERIOUS.BUSINESS",
  description:
    "Premium branding agency for B2B tech scaleups. Brand strategy, visual identity, website and product design that make people smile.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${ppMori.variable} ${nibPro.variable}`}>
      {/* suppressHydrationWarning: some browser extensions inject attributes on
          <body> before hydration, which would otherwise trip a mismatch warning. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

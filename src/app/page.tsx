import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Facts } from "@/components/Facts";
import { Works } from "@/components/Works";
import { Insights } from "@/components/Insights";
import { StackedCardsCSS } from "@/components/StackedCardsCSS";
import { Footer } from "@/components/Footer";
import { CookieConsent } from "@/components/CookieConsent";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <Facts />
        <StackedCardsCSS />
        <Works />
        <Insights />
      </main>
      <Footer />
      <CookieConsent />
    </>
  );
}

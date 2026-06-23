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

import { createClient } from "@/utils/supabase/server";

export const revalidate = 0;

export default async function Home() {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("posts")
    .select("title, slug, category, image_url, created_at")
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(3);

  const { data: topPosts } = await supabase
    .from("posts")
    .select("title, slug, category, image_url, created_at, content")
    .eq("status", "published")
    // TODO: Change this to order by likes_count once the column is added
    .order("created_at", { ascending: false })
    .limit(4);

  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <Facts />
        <StackedCardsCSS />
        <Works posts={topPosts || []} />
        <Insights posts={posts || []} />
      </main>
      <Footer />
      <CookieConsent />
    </>
  );
}

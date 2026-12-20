import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BlogsListing } from "@/components/sections/BlogsListing";
import { getPublishedArticles, getSiteSettings } from "@/lib/content/public";

export const metadata: Metadata = {
  alternates: { canonical: siteUrl("/blogs") },
  title: "Learning platform guides for schools — Amaj Agency",
  description:
    "Guides for schools choosing an LMS, designing bilingual mock exams and connecting results to practice.",
};

export default function BlogsPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<p className="px-6 pt-36 text-center" role="status">Loading articles…</p>}>
        <BlogsContent />
      </Suspense>
    </>
  );
}

async function BlogsContent() {
  const [articles, settings] = await Promise.all([getPublishedArticles(), getSiteSettings()]);
  return (
    <>
      <main id="top">
        <BlogsListing articles={articles} />
      </main>
      <Footer tagline={settings?.footer_tagline} />
    </>
  );
}

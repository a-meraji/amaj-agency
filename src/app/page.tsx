import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridBackdrop } from "@/components/ui/GridBackdrop";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Work } from "@/components/sections/Work";
import { Team } from "@/components/sections/Team";
import { Testimonials } from "@/components/sections/Testimonials";
import { Blog } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";
import { getHomepageContent } from "@/lib/content/public";

export const metadata: Metadata = { alternates: { canonical: siteUrl("/") } };

export default function Home() {
  return (
    <>
      <Navbar onHome />
      <main id="top">
        <Hero />
        <section className="relative mx-auto max-w-6xl px-6 py-12 text-white sm:px-10" aria-labelledby="featured-heading">
          <p className="text-xs font-bold tracking-widest text-[#a9b9ff] uppercase">Featured work</p>
          <h2 id="featured-heading" className="mt-3 text-3xl font-bold">Mimmo Academy</h2>
          <p className="mt-3 max-w-[62ch] leading-7 text-[#cbd5ef]">A platform for learning Italian and preparing for Italy’s driving theory test, with lessons, practice, exams, competition and a learner profile.</p>
          <Link className="mt-3 inline-flex min-h-11 items-center font-semibold text-[#becaff] underline underline-offset-4" href="/work/mimmo-academy">Read the case study</Link>
        </section>
        <Services />
        <Suspense fallback={<p className="p-8 text-center" role="status">Loading site content…</p>}>
          <HomeContent />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <HomeFooter />
      </Suspense>
    </>
  );
}
import { Suspense } from "react";

async function HomeContent() {
  const { projects, staff, articles, contactLinks, settings } = await getHomepageContent();
  return (
    <div id="content-canvas" className="relative isolate overflow-clip bg-ink-900">
      <GridBackdrop className="pointer-events-none -z-10 [mask-image:linear-gradient(to_bottom,transparent_0%,transparent_60px,black_220px)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,transparent_60px,black_220px)]" />
      <Work projects={projects} />
      <Team members={staff} />
      <Testimonials />
      <Blog articles={articles} />
      <Contact links={contactLinks} settings={settings} />
    </div>
  );
}

async function HomeFooter() {
  const { settings } = await getHomepageContent();
  return <Footer tagline={settings?.footer_tagline} />;
}

import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteUrl } from "@/lib/site-url";
import { InquiryForm } from "./InquiryForm";

export const metadata: Metadata = {
  title: "Discuss your learning platform | Amaj Agency",
  description: "Tell Amaj what you’re building. We design and develop custom learning, exam-prep and assessment platforms.",
  alternates: { canonical: siteUrl("/project") },
};

export default function ProjectPage() {
  // Match the root zoom breakpoints in globals.css, without changing global scaling.\n  return <div className="flex min-h-dvh flex-col min-[1024px]:min-h-[125dvh] min-[1920px]:min-h-[111.111112dvh] min-[2200px]:min-h-dvh">
    <Navbar />
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-32 pb-24 text-white sm:px-10 lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16 lg:pt-40">
      <div className="mb-8 lg:mb-0">
        <p className="text-sm font-bold tracking-widest text-[#a9b9ff] uppercase">New projects</p>
        <h1 className="mt-4 text-4xl leading-tight font-bold sm:text-5xl">Tell us about your learning platform</h1>
        <p className="mt-5 max-w-[40ch] text-base leading-7 text-[#cbd5ef]">Planning a new platform or replacing a set of tools you’ve outgrown? Start with the problem you want to solve. You don’t need a full spec.</p>
        <p className="mt-5 text-sm text-[#cbd5ef]">Prefer email? <a href="mailto:contact@amaj.agency" className="font-semibold text-[#c3ccff] underline underline-offset-4">contact@amaj.agency</a></p>
      </div>
      <InquiryForm />
    </main>
    <Footer />
  </div>;
}

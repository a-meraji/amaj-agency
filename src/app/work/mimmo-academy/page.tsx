import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ButtonLink } from "@/components/ui/Button";
import { siteUrl } from "@/lib/site-url";

const title = "Mimmo Academy: From Italian lessons to exam practice";
const intro = "Amaj built Mimmo Academy end to end for people learning Italian or preparing for Italy’s driving theory test.";

export const metadata: Metadata = {
  title: "Mimmo Academy case study | Amaj Agency",
  description: intro,
  alternates: { canonical: siteUrl("/work/mimmo-academy") },
  openGraph: {
    title,
    description: intro,
    images: [siteUrl("/images/work/mimmo-academy.png")],
    type: "article",
  },
};

const modules = [
  ["Lessons and exercises", "Learners can study Italian and practice what they’ve just learned without switching tools."],
  ["Exams and competition", "Timed assessments support exam preparation. A leaderboard adds a way to compete with other learners."],
  ["Learner profile", "The profile shows learners their strengths and weaknesses so they can decide what to review next."],
];

const feedbackSteps = [
  ["See what went wrong", "The exam report puts the Italian question, the correct answer, and its Persian explanation together."],
  ["Return to the topic", "From the course’s mistakes view, learners can go straight back to practice in the relevant lesson rather than searching the whole syllabus."],
  ["Choose the next quiz", "Learners can select a lesson and build a quiz around previous mistakes or questions they marked as uncertain."],
];

export default function MimmoPage() {
  return <>
    <Navbar />
    <main className="mx-auto max-w-6xl px-6 pt-32 pb-24 text-white sm:px-10 lg:pt-40">
      <p className="text-sm font-bold tracking-widest text-[#a9b9ff] uppercase">Case study · Learning & assessment</p>
      <h1 className="mt-4 max-w-4xl text-4xl leading-tight font-bold sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-[64ch] text-lg leading-8 text-[#cbd5ef]">{intro} The product brings lessons, exercises, assessment and progress together in one place.</p>
      <a className="mt-5 inline-flex min-h-11 items-center font-semibold text-[#bdcaff] underline underline-offset-4" href="https://mimmoacademy.com/">Visit Mimmo Academy</a>
      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-[#35436b] bg-[#131c39]">
        <Image src="/images/work/mimmo-academy.png" alt="Mimmo Academy’s learning platform" fill className="object-contain" sizes="(max-width: 768px) 100vw, 1100px" priority />
      </div>
      <section className="mt-14" aria-labelledby="built-heading">
        <h2 id="built-heading" className="text-3xl font-bold">What Amaj built</h2>
        <dl className="mt-6 grid gap-4 md:grid-cols-3">
          {modules.map(([label, description]) => <div key={label} className="rounded-xl border border-[#35436b] bg-[#131c39] p-6">
            <dt className="text-xl font-bold">{label}</dt>
            <dd className="mt-3 text-base leading-7 text-[#cbd5ef]">{description}</dd>
          </div>)}
        </dl>
      </section>
      <section className="mt-14 rounded-xl border border-[#35436b] px-5 py-7 sm:px-8 sm:py-10" aria-labelledby="review-heading">
        <p className="text-sm font-bold tracking-widest text-[#a9b9ff] uppercase">Inside the driving theory course</p>
        <h2 id="review-heading" className="mt-3 text-3xl font-bold">What happens after the test?</h2>
        <p className="mt-3 max-w-[65ch] text-base leading-7 text-[#cbd5ef]">A score can tell a learner they missed a question about a road sign. It can’t show what they confused it with or where to practise again. Mimmo gives that question a way back into the course.</p>
        <ol className="mt-7 grid gap-5 md:grid-cols-3">
          {feedbackSteps.map(([label, description], index) => (
            <li key={label} className="border-s-2 border-[#536795] ps-4">
              <span aria-hidden="true" className="mb-2 block text-sm font-semibold text-[#a9b9ff]">0{index + 1}</span>
              <h3 className="text-lg font-bold">{label}</h3>
              <p className="mt-2 text-sm leading-6 text-[#cbd5ef]">{description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="mt-14 border-t border-[#35436b] pt-9">
        <h2 className="mb-5 text-3xl font-bold">Building a learning product of your own?</h2>
        <ButtonLink href="/project?from=mimmo" arrow>Discuss your platform</ButtonLink>
      </section>
    </main>
    <Footer />
  </>;
}

import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Project } from "@/lib/content/database";
import { imageUrl } from "@/lib/content/presentation";

const caseStudyPaths = new Map([["mimmo", "/work/mimmo-academy"]]);

function publicProjectUrl(url: string) {
  try {
    const target = new URL(url);
    return target.protocol === "https:" || target.protocol === "http:" ? target.href : null;
  } catch {
    return null;
  }
}

export async function Work({ projects }: { projects: Project[] }) {
  const t = await getTranslations("Work");
  if (projects.length === 0) return <div id="work" />;

  return (
    <section id="work" aria-labelledby="work-heading" className="relative scroll-mt-24 px-6 py-20 sm:px-10 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Eyebrow tone="periwinkle" endLine="w-24">{t("eyebrow")}</Eyebrow>
        <h2 id="work-heading" className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {t("titleLight")} {t("titleBold")}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-[#bdc7e4] sm:text-lg">{t("subtitle")}</p>
        <ul className="mt-9 grid list-none gap-5 md:grid-cols-2 md:gap-6">
          {projects.map((project) => {
            const casePath = caseStudyPaths.get(project.slug);
            const href = casePath ?? publicProjectUrl(project.url);
            const headingId = `work-${project.id}-title`;
            const linkId = `work-${project.id}-link`;

            return (
              <li key={project.id} className="min-w-0">
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#35436b] bg-[#131c39]">
                  <div className="relative aspect-video overflow-hidden bg-[#101831]">
                    <Image
                      src={imageUrl(project.image_path)}
                      alt=""
                      fill
                      sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1279px) 46vw, 550px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-1 flex-col items-start p-5 sm:p-6">
                    <h3 id={headingId} className="text-xl font-bold text-white">{project.name}</h3>
                    <p className="mt-2 mb-4 text-base leading-7 text-[#cbd5ef]">{project.description}</p>
                    {href && (
                      <Link
                        href={href}
                        id={linkId}
                        aria-labelledby={`${linkId} ${headingId}`}
                        className="mt-auto inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-[#bdcaff] underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bdcaff]"
                      >
                        {t(casePath ? "caseStudy" : "projectSite")} <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

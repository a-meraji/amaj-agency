import { getTranslations } from "next-intl/server";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { getPublishedTestimonials } from "@/lib/content/public";

export async function Testimonials() {
  const [t, published] = await Promise.all([
    getTranslations("Testimonials"),
    getPublishedTestimonials(),
  ]);
  // Mimmo already has a project card and its own case study. Use this area for other proof.
  const entries = published.filter(({ role, quote }) => !/\bmimmo\b/i.test(role + " " + quote));
  if (entries.length === 0) return <div id="testimonials" />;

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="scroll-mt-24 px-6 py-16 sm:px-10 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Eyebrow tone="periwinkle" endLine="w-24">{t("eyebrow")}</Eyebrow>
        <h2 id="testimonials-heading" className="mt-4 text-4xl font-semibold tracking-tight text-white">
          {t("titleLine1")} {t("titleBold")} {t("titleEnd")}
        </h2>
        <p className="mt-3 max-w-lg text-base leading-7 text-[#bdc7e4]">{t("subtitle")}</p>
        <ul className="mt-8 grid list-none gap-5 md:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <li key={entry.id}>
              <figure className="flex h-full flex-col rounded-xl border border-[#35436b] bg-[#131c39] p-5 sm:p-6">
                <blockquote className="flex-1 text-base leading-7 text-white"><p>{entry.quote}</p></blockquote>
                <figcaption className="mt-5 border-t border-[#35436b] pt-4 text-sm leading-6 text-[#bdc7e4]">
                  <span className="block font-semibold text-white">{entry.name}</span>
                  {entry.role}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

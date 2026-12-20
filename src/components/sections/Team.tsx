import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { StaffMember } from "@/lib/content/database";
import { imageUrl } from "@/lib/content/presentation";

export async function Team({ members }: { members: StaffMember[] }) {
  const t = await getTranslations("Team");
  if (members.length === 0) return <div id="team" />;

  return (
    <section id="team" aria-labelledby="team-heading" className="scroll-mt-24 border-y border-[#35436b]/60 px-6 py-16 sm:px-10 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Eyebrow tone="periwinkle" endLine="w-24">{t("eyebrow")}</Eyebrow>
        <h2 id="team-heading" className="mt-4 text-4xl font-semibold tracking-tight text-white">{t("title")}</h2>
        <p className="mt-3 max-w-xl text-base leading-7 text-[#bdc7e4]">{t("subtitle")}</p>
        <ul className="mt-8 grid list-none gap-x-7 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((member) => (
            <li key={member.id} className="flex min-w-0 items-center gap-4">
              <Image src={imageUrl(member.image_path)} alt="" width={64} height={64} className="size-16 shrink-0 rounded-full object-cover object-top" />
              <div>
                <h3 className="font-semibold text-white">{member.name}</h3>
                <p className="mt-1 text-sm leading-6 text-[#bdc7e4]">{member.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

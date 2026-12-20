"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireContentAdmin } from "@/lib/content/authorization";
import { growthDb } from "@/lib/growth/db";
import { stages } from "@/lib/growth/input";

export async function updateLeadStage(form: FormData) {
  await requireContentAdmin();
  const input = z.object({ id: z.uuid(), stage: z.enum(stages) }).safeParse({
    id: form.get("id"), stage: form.get("stage"),
  });
  if (!input.success) return;
  await growthDb().query("update amaj_growth.inquiries set status=$2 where id=$1", [input.data.id, input.data.stage]);
  revalidatePath("/admin/leads");
}

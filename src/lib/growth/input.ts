import { z } from "zod";

export const entries = ["hero", "nav", "mimmo", "contact"] as const;
export const stages = ["new", "qualified", "call", "proposal", "won", "closed"] as const;
export const pages = ["home", "mimmo", "project", "blog"] as const;
export const events = ["page_view", "project_cta_click", "project_form_start"] as const;

export function campaignTag(value: unknown, max = 48): string {
  return typeof value === "string" && /^[a-z0-9][a-z0-9_.-]*$/i.test(value) && value.length <= max ? value.toLowerCase() : "";
}

export const inquiryInput = z.object({
  id: z.uuid(),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().max(254).email().transform(value => value.toLowerCase()),
  organization: z.string().trim().max(120),
  brief: z.string().trim().min(20).max(2000),
  entry: z.enum(entries).or(z.literal("")),
  source: z.string().transform(value => campaignTag(value)),
  campaign: z.string().transform(value => campaignTag(value, 72)),
  website: z.literal(""),
});

export const analyticsInput = z.object({ event: z.enum(events), page: z.enum(pages) });

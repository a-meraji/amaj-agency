"use server";

import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { growthDb } from "@/lib/growth/db";
import { inquiryInput } from "@/lib/growth/input";

type Result = { status: "idle" | "success" | "error"; message?: string };

export async function submitInquiry(_previous: Result, form: FormData): Promise<Result> {
  const candidate = Object.fromEntries(["id","name","email","organization","brief","entry","source","campaign","website"].map(key => [key, form.get(key) ?? ""]));
  const input = inquiryInput.safeParse(candidate);
  if (!input.success) return { status: "error", message: "Check your name, email and project description, then try again." };
  const secret = process.env.AMAJ_GROWTH_SECRET;
  if (!secret) return { status: "error", message: "The form is temporarily unavailable. Please email contact@amaj.agency instead." };
  const data = input.data;
  let client;
  try {
    const requestHeaders = await headers();
    const address = requestHeaders.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "unavailable";
    const key = createHmac("sha256", secret).update(address).digest("hex");
    client = await growthDb().connect();
    await client.query("begin");
    await client.query("set local statement_timeout = '4s'");
    const { rows: [limit] } = await client.query<{ hits: number }>(
      `insert into amaj_growth.rate_limits (key,bucket) values ($1,date_trunc('hour',now()))
       on conflict (key,bucket) do update set hits=least(amaj_growth.rate_limits.hits+1,11)
       returning hits`, [key],
    );
    if (limit.hits > 10) {
      await client.query("commit");
      return { status: "error", message: "Too many requests. Try later or email contact@amaj.agency." };
    }
    await client.query("delete from amaj_growth.rate_limits where bucket < now() - interval '24 hours'");
    const duplicate = await client.query(
      "select id from amaj_growth.inquiries where id=$1 and email=$2", [data.id, data.email],
    );
    if (!duplicate.rowCount) {
      await client.query("select pg_advisory_xact_lock(hashtextextended($1, 136857))", [data.email]);
      const recent = await client.query(
        "select id from amaj_growth.inquiries where email=$1 and created_at > now() - interval '30 minutes' limit 3",
        [data.email],
      );
      if ((recent.rowCount ?? 0) >= 3) {
        await client.query("commit");
        return { status: "error", message: "Too many requests. Try later or email contact@amaj.agency." };
      }
      const saved = await client.query(
        `insert into amaj_growth.inquiries (id,name,email,organization,brief,source,campaign,entry)
         values ($1,$2,$3,$4,$5,$6,$7,$8) on conflict (id) do nothing`,
        [data.id,data.name,data.email,data.organization,data.brief,data.source,data.campaign,data.entry],
      );
      if (!saved.rowCount) {
        await client.query("rollback");
        return { status: "error", message: "The form could not be saved. Reload the page and try again." };
      }
    }
    await client.query("commit");
    return { status: "success" };
  } catch {
    if (client) await client.query("rollback").catch(() => undefined);
    console.error("Amaj inquiry storage unavailable");
    return { status: "error", message: "The request was not confirmed. Try again or email contact@amaj.agency." };
  } finally {
    client?.release();
  }
}

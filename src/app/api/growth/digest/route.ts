import { timingSafeEqual } from "node:crypto";
import { growthDb } from "@/lib/growth/db";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const header = request.headers.get("authorization");
  if (!secret || !header) return new Response(null, { status: 401 });
  const actual = Buffer.from(header);
  const wanted = Buffer.from(`Bearer ${secret}`);
  if (actual.length !== wanted.length || !timingSafeEqual(actual, wanted)) {
    return new Response(null, { status: 401 });
  }
  try {
    const db = growthDb();
    const [activity, leads] = await Promise.all([
      db.query<{event: string; total: number}>(
        `select event, sum(hits)::int as total from amaj_growth.daily_events
         where day = (now() at time zone 'UTC')::date - 1 group by event`,
      ),
      db.query<{inquiries: number; new_unreviewed: number; qualified_or_later_7d: number}>(
        `with boundary as (select date_trunc('day', now() at time zone 'UTC') at time zone 'UTC' as today)
         select count(*) filter (where created_at >= today - interval '1 day' and created_at < today)::int as inquiries,
                count(*) filter (where status='new')::int as new_unreviewed,
                count(*) filter (where created_at >= today-interval '7 days' and status in ('qualified','call','proposal','won'))::int as qualified_or_later_7d
         from amaj_growth.inquiries, boundary where email not like '%@%.invalid'`,
      ),
    ]);
    const totals = Object.fromEntries(activity.rows.map(({event,total}) => [event,total]));
    console.info("AMAJ_GROWTH_DIGEST " + JSON.stringify({
      utc_day: new Date(Date.now()-86400000).toISOString().slice(0,10),
      page_views: totals.page_view ?? 0,
      cta_clicks: totals.project_cta_click ?? 0,
      form_starts: totals.project_form_start ?? 0,
      ...leads.rows[0],
    }));
    return new Response(null, { status: 204 });
  } catch {
    console.error("Amaj growth digest unavailable");
    return new Response(null, { status: 503 });
  }
}

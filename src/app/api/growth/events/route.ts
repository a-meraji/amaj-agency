import { growthDb } from "@/lib/growth/db";
import { analyticsInput } from "@/lib/growth/input";

export async function POST(request: Request) {
  if (process.env.VERCEL_ENV === "preview") return new Response(null, { status: 204 });
  if (request.headers.get("sec-fetch-site") !== "same-origin") return new Response(null, { status: 403 });
  const length = Number(request.headers.get("content-length"));
  if (!length || length > 240 || !request.headers.get("content-type")?.startsWith("application/json")) {
    return new Response(null, { status: 400 });
  }
  const input = analyticsInput.safeParse(await request.json().catch(() => null));
  if (!input.success) return new Response(null, { status: 400 });
  const { event, page } = input.data;
  try {
    await growthDb().query(
      `insert into amaj_growth.daily_events (day,event,page) values ((now() at time zone 'UTC')::date,$1,$2)
       on conflict (day,event,page) do update set hits=amaj_growth.daily_events.hits+1`, [event,page],
    );
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 503 });
  }
}

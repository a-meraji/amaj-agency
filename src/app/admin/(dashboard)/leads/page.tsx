import { Suspense } from "react";
import { requireContentAdmin } from "@/lib/content/authorization";
import { growthDb } from "@/lib/growth/db";
import { stages, type events } from "@/lib/growth/input";
import { adminInput, adminPanel, pageTitle, secondaryButton } from "../dashboard-ui";
import { updateLeadStage } from "./actions";

type Lead = {
  id: string; created_at: Date; name: string; email: string; organization: string;
  brief: string; source: string; campaign: string; entry: string; status: typeof stages[number];
};

const statusNames = { new: "New", qualified: "Qualified", call: "Call booked", proposal: "Proposal", won: "Won", closed: "Closed" };

export default function LeadsPage() {
  return <Suspense fallback={<p role="status">Loading growth dashboard…</p>}><LeadsContent /></Suspense>;
}

async function readGrowth() {
  const db = growthDb();
  return Promise.all([
    db.query<Lead>("select * from amaj_growth.inquiries where email not like '%@%.invalid' order by created_at desc limit 100"),
    db.query<{ event: typeof events[number]; total: number }>(
      "select event, coalesce(sum(hits),0)::integer as total from amaj_growth.daily_events where day >= (now() at time zone 'UTC')::date-6 group by event"),
    db.query<{ total: number; new: number; qualified: number; calls: number }>(
      `select count(*) filter (where created_at >= (((now() at time zone 'UTC')::date-6)::timestamp at time zone 'UTC'))::integer as total,
              count(*) filter (where status='new')::integer as new,
              count(*) filter (where status='qualified')::integer as qualified,
              count(*) filter (where status='call')::integer as calls
       from amaj_growth.inquiries where email not like '%@%.invalid'`),
  ]);
}

async function LeadsContent() {
  await requireContentAdmin();
  const data = await readGrowth().catch(() => null);
  if (!data) return <><h1 className={pageTitle}>Growth & leads</h1><p role="status" className="mt-4">Growth storage is temporarily unavailable. Try again shortly.</p></>;

  const [leads, events, counts] = data;
  const totals = Object.fromEntries(events.rows.map(({ event, total }) => [event, total]));
  const stats: Array<[string, number]> = [
    ["Page views", totals.page_view ?? 0], ["Project CTA clicks", totals.project_cta_click ?? 0],
    ["Form starts", totals.project_form_start ?? 0], ["Requests received", counts.rows[0]?.total ?? 0],
  ];

  return <div className="mx-auto max-w-6xl">
    <h1 className={pageTitle}>Growth & leads</h1>
    <p className="mt-2 text-fg-muted-blue">Last 7 UTC dates, including today. Requests count saved inquiries. Activity includes repeat visits.</p>
    <dl className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map(([label,total]) => <div className={adminPanel + " p-4"} key={label}>
        <dt className="text-sm text-fg-muted-blue">{label}</dt><dd className="mt-2 text-3xl font-bold">{total}</dd>
      </div>)}
    </dl>
    <h2 className="mt-8 text-xl font-bold">Current pipeline · all dates</h2>
    <p className="mt-2 text-fg-muted-blue">{counts.rows[0]?.qualified ?? 0} qualified · {counts.rows[0]?.calls ?? 0} at the call booked stage</p>
    <p className="mt-2 text-sm text-fg-muted-blue">Check the school’s learner group, teaching problem and decision maker before marking an inquiry qualified.</p>
    <h2 className="mt-10 mb-3 text-xl font-bold">Recent inquiries · {counts.rows[0]?.new ?? 0} new</h2>
    {leads.rows.length === 0 && <p className="text-fg-muted-blue">No live inquiries yet.</p>}
    <ul className="grid gap-3">
      {leads.rows.map(lead => <li key={lead.id} className={adminPanel + " p-5"}>
        <div className="flex flex-wrap justify-between gap-3">
          <div>
            <h3 className="font-bold break-words">{lead.name}{lead.organization && " · " + lead.organization}</h3>
            <a className="break-all text-periwinkle underline" href={`mailto:${lead.email}`}>{lead.email}</a>
          </div>
          <time className="text-sm text-fg-muted-blue" dateTime={lead.created_at.toISOString()}>{lead.created_at.toISOString().slice(0,10)} UTC</time>
        </div>
        <p className="mt-4 max-w-[76ch] whitespace-pre-wrap break-words">{lead.brief}</p>
        <p className="mt-3 text-sm text-fg-muted-blue">Source: {[lead.source,lead.campaign,lead.entry].filter(Boolean).join(" · ") || "Not tagged"}</p>
        <form action={updateLeadStage} className="mt-4 flex items-center gap-3">
          <input type="hidden" name="id" value={lead.id} />
          <label className="max-w-48 flex-1"><span className="sr-only">Status for {lead.name}</span>
            <select className={adminInput} name="stage" defaultValue={lead.status}>{stages.map(stage => <option key={stage} value={stage}>{statusNames[stage]}</option>)}</select>
          </label>
          <button className={secondaryButton} type="submit">Save status</button>
        </form>
      </li>)}
    </ul>
  </div>;
}

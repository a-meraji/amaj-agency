"use client";

import { useActionState, useRef, useState } from "react";
import { allowsGrowthTracking, recordGrowth } from "@/components/GrowthAnalytics";
import { entries } from "@/lib/growth/input";
import { submitInquiry } from "./actions";

const field = "min-h-12 w-full rounded-lg border border-[#506192] bg-[#111935] px-3 py-2 text-base text-white placeholder:text-[#aab7dc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a9b9ff]";

export function InquiryForm() {
  const began = useRef(false);
  const key = useRef<string | null>(null);
  const [draft, setDraft] = useState({ name: "", email: "", organization: "", brief: "" });
  const [state, formAction, pending] = useActionState(async (previous: Parameters<typeof submitInquiry>[0], data: FormData) => {
    key.current ??= window.crypto.randomUUID();
    data.set("id", key.current);
    const params = new URLSearchParams(window.location.search);
    const entry = params.get("from");
    if (entries.some(item => item === entry)) data.set("entry", entry!);
    try {
      const campaign = allowsGrowthTracking() && JSON.parse(sessionStorage.getItem("amaj-campaign") ?? "null");
      const guide = allowsGrowthTracking() && !params.has("utm_source") && !campaign?.source
        ? sessionStorage.getItem("amaj-guide") : null;
      data.set("source", params.get("utm_source") ?? campaign?.source ?? (guide ? "blog" : ""));
      data.set("campaign", params.get("utm_campaign") ?? campaign?.campaign ?? guide ?? "");
    } catch { /* Browser storage is optional. */ }
    return submitInquiry(previous, data);
  }, { status: "idle" });

  if (state.status === "success") {
    return <div role="status" className="rounded-xl border border-[#5369a6] bg-[#121d3d] p-6">
      <h2 className="text-xl font-bold text-white">Project inquiry received</h2>
      <p className="mt-2 text-[#cbd5ef]">Thanks for sharing your plans. We’ll reply to the email you provided.</p>
    </div>;
  }

  return <form action={formAction} className="grid gap-5 rounded-xl border border-[#35436b] bg-[#131c39] p-5 sm:p-8" onChange={() => {
    if (!began.current) {
      began.current = true;
      recordGrowth("project_form_start", "project");
    }
  }}>
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="grid gap-2 text-sm font-semibold">Name
        <input name="name" autoComplete="name" required minLength={2} maxLength={100} className={field} value={draft.name} onChange={ev => setDraft({ ...draft, name: ev.target.value })} />
      </label>
      <label className="grid gap-2 text-sm font-semibold">Work email
        <input name="email" type="email" autoComplete="email" required maxLength={254} className={field} value={draft.email} onChange={ev => setDraft({ ...draft, email: ev.target.value })} />
      </label>
    </div>
    <label className="grid gap-2 text-sm font-semibold">Organization <span className="sr-only">(optional)</span>
      <input name="organization" autoComplete="organization" maxLength={120} placeholder="Optional" className={field} value={draft.organization} onChange={ev => setDraft({ ...draft, organization: ev.target.value })} />
    </label>
    <label className="grid gap-2 text-sm font-semibold">What are you building?
      <textarea name="brief" rows={5} required minLength={20} maxLength={2000} placeholder="Tell us who it’s for, what learners need to do, and when you’d like to start." aria-describedby="inquiry-privacy" className={field} value={draft.brief} onChange={ev => setDraft({ ...draft, brief: ev.target.value })} />
    </label>
    <div hidden aria-hidden="true"><label>Leave this blank<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    {state.status === "error" && <p role="alert" className="text-sm font-semibold text-[#ffb9bd]">{state.message}</p>}
    <p id="inquiry-privacy" className="text-sm leading-6 text-[#bdc7e4]">We use your details to respond to your inquiry. Please don’t include student records, passwords, or other sensitive information.</p>
    <button type="submit" disabled={pending} className="min-h-12 rounded-lg bg-[#becaff] px-5 font-bold text-[#0c1434] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a9b9ff] disabled:opacity-70 sm:justify-self-start">
      {pending ? "Sending…" : "Send project inquiry"}
    </button>
    <noscript><p className="text-sm">To get in touch without JavaScript, email <a className="underline" href="mailto:contact@amaj.agency">contact@amaj.agency</a>.</p></noscript>
  </form>;
}

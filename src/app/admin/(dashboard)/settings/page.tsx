import { getEditableSettings } from "@/lib/content/admin";
import { settingsFields } from "@/lib/content/editor-fields";
import { saveSettings } from "../../content-actions";
import { ContentForm } from "../content-form";

export default async function SiteSettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [settings, query] = await Promise.all([getEditableSettings(), searchParams]);

  return (
    <>
      <h1 className="text-[28px] leading-tight font-bold tracking-tight sm:text-h2">Site settings</h1>
      <p className="mt-3 text-fg-muted-blue">Edit the homepage contact section and footer. Invite schools to describe a course, practice or assessment problem without sharing student data.</p>
      {query.saved === "1" && <p role="status" className="mt-3 text-emerald-200">Settings saved.</p>}
      <ContentForm fields={settingsFields} initial={settings ?? {}} save={saveSettings} />
    </>
  );
}

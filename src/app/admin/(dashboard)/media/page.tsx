import Link from "next/link";
import { requireContentAdmin } from "@/lib/content/authorization";
import { MediaPreview } from "../media-preview";
import { listMedia } from "@/lib/content/admin";
import { pageTitle } from "../dashboard-ui";
import { MediaLibrary } from "../media-library";

export default async function MediaLibraryPage() {
  const { client } = await requireContentAdmin();
  const [assets, covers] = await Promise.all([
    listMedia(),
    client.from("articles").select("id,title,image_path,image_alt").eq("is_published", true).order("title"),
  ]);
  if (covers.error) throw new Error("Unable to load article covers.");

  return (
    <>
      <h1 className={pageTitle}>Media library</h1>
      <h2 className="mt-6 font-bold">Published article covers</h2>
      <p className="mt-2 text-sm text-fg-muted-blue">Open an article to replace its cover. Check the <a className="underline" href="/editorial-handbook.md">cover handbook</a> before uploading.</p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {covers.data.map(cover => <li key={cover.id} className="min-w-0">
          <MediaPreview path={cover.image_path} label={cover.image_alt || cover.title} image />
          <Link className="block mt-2 underline" href={`/admin/articles/${cover.id}`}>{cover.title}</Link>
        </li>)}
      </ul>
      <div className="mt-6">
        <MediaLibrary assets={assets} />
      </div>
    </>
  );
}

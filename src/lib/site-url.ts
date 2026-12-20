export function siteUrl(path: string): string {
  return new URL(path, "https://www.amaj.agency").href;
}

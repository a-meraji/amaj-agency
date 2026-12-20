"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { events, pages } from "@/lib/growth/input";

type EventName = typeof events[number];
type Page = typeof pages[number];

function pageName(pathname: string): Page | undefined {
  if (pathname === "/") return "home";
  if (pathname === "/work/mimmo-academy") return "mimmo";
  if (pathname === "/project") return "project";
  if (pathname === "/blogs" || pathname.startsWith("/blogs/")) return "blog";
}

export function allowsGrowthTracking() {
  return !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl && navigator.doNotTrack !== "1";
}

export function recordGrowth(event: EventName, page: Page) {
  if (!allowsGrowthTracking()) return;
  const body = JSON.stringify({ event, page });
  void fetch("/api/growth/events", {
    method: "POST", headers: { "Content-Type": "application/json" }, body,
    keepalive: true, credentials: "omit",
  }).catch(() => {});
}

export function GrowthAnalytics() {
  const pathname = usePathname();
  useEffect(() => {
    const page = pageName(pathname);
    if (!page) return;
    try {
      const params = new URLSearchParams(window.location.search);
      if (allowsGrowthTracking() && params.has("utm_source")) {
        sessionStorage.removeItem("amaj-guide");
        sessionStorage.setItem("amaj-campaign", JSON.stringify({
          source: params.get("utm_source")?.slice(0,48),
          campaign: params.get("utm_campaign")?.slice(0,72),
        }));
      }
      if (allowsGrowthTracking() && /^\/blogs\/[a-z0-9-]{1,72}$/.test(pathname)) {
        sessionStorage.setItem("amaj-guide", pathname.slice(7));
      }
    } catch { /* No storage needed for analytics. */ }
    recordGrowth("page_view", page);

    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest("a[href]");
      if (anchor instanceof HTMLAnchorElement && anchor.origin === window.location.origin && anchor.pathname === "/project") {
        recordGrowth("project_cta_click", page!);
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);
  return null;
}

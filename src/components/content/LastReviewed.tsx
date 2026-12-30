import { CONTENT_LAST_REVIEWED } from "@/lib/seo/site";

/**
 * Visible review date. Reads the same constant as the sitemap `lastmod` and
 * WebPage `dateModified`, so what visitors see and what the markup claims agree.
 */
export function LastReviewed() {
  const label = new Date(`${CONTENT_LAST_REVIEWED}T00:00:00Z`).toLocaleDateString(
    "en-IN",
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }
  );

  return (
    <p className="container mx-auto max-w-6xl px-4 pb-8 text-sm text-muted-foreground">
      Page last reviewed by Relicomp Elevators:{" "}
      <time dateTime={CONTENT_LAST_REVIEWED}>{label}</time>
    </p>
  );
}

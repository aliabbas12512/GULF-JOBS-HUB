import type { MetadataRoute } from "next";
import { supabaseAdmin } from "@/lib/supabase/server";
import { guides } from "@/lib/guides/data";
import { withTimeout } from "@/lib/db/resilient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.sbtjobshub.online";

// Regenerate hourly so newly published/bulk-imported jobs appear in the
// sitemap without requiring a full redeploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Degrade to the static routes below rather than failing sitemap
  // generation entirely if the database is briefly unreachable or env
  // vars are not yet configured (e.g. straight after a first deploy).
  // Supabase client property access can throw synchronously (missing env
  // vars), so this needs a real try/catch rather than a chained .catch(),
  // which would never see an error thrown before Promise.all is invoked.
  let jobs: { slug: string; updated_at: string; category_id: string | null; country_id: string | null }[] | null =
    null;
  let categories: { slug: string; id: string }[] | null = null;
  let countries: { slug: string; id: string }[] | null = null;
  try {
    const result = await withTimeout(
      Promise.all([
      supabaseAdmin
        .from("jobs")
        .select("slug, updated_at, category_id, country_id")
        .eq("status", "published")
        .order("updated_at", { ascending: false })
        .limit(5000),
      supabaseAdmin.from("categories").select("slug, id"),
        supabaseAdmin.from("countries").select("slug, id"),
      ]),
      1500,
      "sitemap"
    );
    jobs = result[0].data;
    categories = result[1].data;
    countries = result[2].data;
  } catch {
    // fall through with null data below
  }

  // Only list category/location pages that currently have at least one
  // published job - an empty category or location page is thin content
  // and shouldn't be advertised to crawlers via the sitemap.
  const categoryIdsWithJobs = new Set((jobs ?? []).map((j) => j.category_id).filter(Boolean));
  const countryIdsWithJobs = new Set((jobs ?? []).map((j) => j.country_id).filter(Boolean));

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/jobs`, changeFrequency: "hourly", priority: 0.9 },
    { url: `${siteUrl}/categories`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/locations`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/cookie-policy`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const jobRoutes: MetadataRoute.Sitemap = (jobs ?? []).map((job) => ({
    url: `${siteUrl}/jobs/${job.slug}`,
    lastModified: job.updated_at,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = (categories ?? [])
    .filter((c) => categoryIdsWithJobs.has(c.id))
    .map((c) => ({
      url: `${siteUrl}/categories/${c.slug}`,
      changeFrequency: "daily",
      priority: 0.6,
    }));

  const countryRoutes: MetadataRoute.Sitemap = (countries ?? [])
    .filter((c) => countryIdsWithJobs.has(c.id))
    .map((c) => ({
      url: `${siteUrl}/locations/${c.slug}`,
      changeFrequency: "daily",
      priority: 0.6,
    }));

  const guideRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/guides`, changeFrequency: "monthly", priority: 0.6 },
    ...guides.map((g) => ({
      url: `${siteUrl}/guides/${g.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];

  return [...staticRoutes, ...jobRoutes, ...categoryRoutes, ...countryRoutes, ...guideRoutes];
}

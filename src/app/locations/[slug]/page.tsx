import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { supabaseAdmin } from "@/lib/supabase/server";
import { listPublicJobs } from "@/lib/db/jobs";
import { getLocationsByCountry } from "@/lib/db/reference-data";
import { JobCard } from "@/components/jobs/JobCard";
import { EmptyState } from "@/components/jobs/EmptyState";
import { Pagination } from "@/components/jobs/Pagination";
import { cn } from "@/lib/utils/cn";
import { guides } from "@/lib/guides/data";
import { publicReadResult } from "@/lib/db/resilient";

type Params = { slug: string };
type SearchParamsT = { city?: string; page?: string };

async function getCountry(slug: string) {
  const { value, degraded } = await publicReadResult(
    "getCountry",
    async () => {
      const { data, error } = await supabaseAdmin
        .from("countries")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw new Error(error.message);
      return data;
    },
    null
  );
  if (value) return value;
  if (degraded) {
    return {
      id: "",
      name: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      slug,
    };
  }
  return null;
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<SearchParamsT>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { city } = await searchParams;
  const country = await getCountry(slug);
  if (!country) return { title: "Location Not Found" };

  const { total } = await listPublicJobs({
    countrySlug: slug,
    locationSlug: city,
    page: 1,
    pageSize: 1,
  });

  return {
    title: city ? `Jobs in ${country.name}` : `Jobs in ${country.name}`,
    description: `Browse the latest jobs in ${country.name}.`,
    // City filter is a view of this same page, not a distinct page - always
    // canonicalize to the country URL so ?city=... variants aren't indexed
    // as separate near-duplicate pages.
    alternates: { canonical: `/locations/${slug}` },
    // Keep thin/empty combinations (e.g. a city with no current openings)
    // out of the index, but still crawlable.
    robots: total > 0 ? undefined : { index: false, follow: true },
  };
}

export default async function LocationDetailPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<SearchParamsT>;
}) {
  const { slug } = await params;
  const { city, page: pageParam } = await searchParams;
  const country = await getCountry(slug);
  if (!country) notFound();

  const cities = await getLocationsByCountry(country.id);
  const page = Math.max(1, Number(pageParam) || 1);
  const { jobs, total, totalPages } = await listPublicJobs({
    countrySlug: slug,
    locationSlug: city,
    page,
  });
  const relatedGuides = guides.filter((g) => g.relatedCountrySlug === slug);

  return (
    <div className="container-page py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">Jobs in {country.name}</h1>
        <p className="mt-1.5 text-sm text-slate-500">
          {total} {total === 1 ? "job" : "jobs"} available.
        </p>
        {relatedGuides.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
            {relatedGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                {g.title}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            ))}
          </div>
        )}
      </div>

      {cities.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          <Link
            href={`/locations/${slug}`}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium",
              !city
                ? "border-brand-500 bg-brand-50 text-brand-700"
                : "border-slate-200 text-slate-600 hover:border-brand-300"
            )}
          >
            All Cities
          </Link>
          {cities.map((c) => (
            <Link
              key={c.id}
              href={`/locations/${slug}?city=${c.slug}`}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium",
                city === c.slug
                  ? "border-brand-500 bg-brand-50 text-brand-700"
                  : "border-slate-200 text-slate-600 hover:border-brand-300"
              )}
            >
              {c.name}
            </Link>
          ))}
        </div>
      )}

      {jobs.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <EmptyState
          title={`No jobs found in ${country.name} right now.`}
          description="Check back soon or browse all open positions."
          clearHref="/jobs"
        />
      )}

      <Pagination
        basePath={`/locations/${slug}`}
        searchParams={{ city }}
        page={page}
        totalPages={totalPages}
      />
    </div>
  );
}

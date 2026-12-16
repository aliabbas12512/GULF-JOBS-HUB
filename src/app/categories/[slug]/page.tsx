import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { supabaseAdmin } from "@/lib/supabase/server";
import { listPublicJobs } from "@/lib/db/jobs";
import { JobCard } from "@/components/jobs/JobCard";
import { EmptyState } from "@/components/jobs/EmptyState";
import { Pagination } from "@/components/jobs/Pagination";
import { guides } from "@/lib/guides/data";
import { publicReadResult } from "@/lib/db/resilient";

type Params = { slug: string };
type SearchParamsT = { page?: string };

async function getCategory(slug: string) {
  const { value, degraded } = await publicReadResult(
    "getCategory",
    async () => {
      const { data, error } = await supabaseAdmin
        .from("categories")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw new Error(error.message);
      return data;
    },
    null
  );
  if (value) return value;
  // DB down != category doesn't exist: render an empty state named from the
  // slug instead of 500/404. A genuine miss (DB answered, no row) 404s.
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
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) return { title: "Category Not Found" };

  const { total } = await listPublicJobs({ categorySlug: slug, page: 1, pageSize: 1 });

  return {
    title: `${category.name} Jobs`,
    description: `Browse the latest ${category.name} jobs across the Gulf region.`,
    alternates: { canonical: `/categories/${slug}` },
    // A category page with no open roles is thin content - keep it
    // crawlable (so links still pass through) but out of the index until
    // it has real listings again.
    robots: total > 0 ? undefined : { index: false, follow: true },
  };
}

export default async function CategoryDetailPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<SearchParamsT>;
}) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;
  const category = await getCategory(slug);
  if (!category) notFound();

  const page = Math.max(1, Number(pageParam) || 1);
  const { jobs, total, totalPages } = await listPublicJobs({ categorySlug: slug, page });
  const relatedGuide = guides.find((g) => g.relatedCategorySlug === slug);

  return (
    <div className="container-page py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">{category.name} Jobs</h1>
        <p className="mt-1.5 text-sm text-slate-500">
          {total} {total === 1 ? "job" : "jobs"} available in {category.name}.
        </p>
        {relatedGuide && (
          <Link
            href={`/guides/${relatedGuide.slug}`}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            Read our {category.name} career guide
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        )}
      </div>

      {jobs.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <EmptyState
          title={`No ${category.name} jobs found right now.`}
          description="Check back soon or browse all open positions."
          clearHref="/jobs"
        />
      )}

      <Pagination basePath={`/categories/${slug}`} searchParams={{}} page={page} totalPages={totalPages} />
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { getGuide, guides } from "@/lib/guides/data";
import { supabaseAdmin } from "@/lib/supabase/server";
import { buildBreadcrumbSchema } from "@/lib/seo/jobPostingSchema";
import { safeJsonLd } from "@/lib/utils/jsonLd";
import { safePublicRead } from "@/lib/db/resilient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.sbtjobshub.online";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide Not Found" };

  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: "article",
      url: `${siteUrl}/guides/${guide.slug}`,
    },
  };
}

export default async function GuideDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const [relatedCategory, relatedCountry] = await Promise.all([
    guide.relatedCategorySlug
      ? safePublicRead(
          "guideRelatedCategory",
          async () => {
            const { data, error } = await supabaseAdmin
              .from("categories")
              .select("name, slug")
              .eq("slug", guide.relatedCategorySlug!)
              .maybeSingle();
            if (error) throw new Error(error.message);
            return data;
          },
          null
        )
      : null,
    guide.relatedCountrySlug
      ? safePublicRead(
          "guideRelatedCountry",
          async () => {
            const { data, error } = await supabaseAdmin
              .from("countries")
              .select("name, slug")
              .eq("slug", guide.relatedCountrySlug!)
              .maybeSingle();
            if (error) throw new Error(error.message);
            return data;
          },
          null
        )
      : null,
  ]);

  const otherGuides = guides.filter((g) => g.slug !== guide.slug).slice(0, 3);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url: `${siteUrl}/guides/${guide.slug}`,
  };
  const breadcrumbLd = buildBreadcrumbSchema([
    { name: "Home", url: siteUrl },
    { name: "Career Guides", url: `${siteUrl}/guides` },
    { name: guide.title, url: `${siteUrl}/guides/${guide.slug}` },
  ]);

  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleLd) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbLd) }}
      />

      <div className="border-b border-slate-200 bg-white">
        <div className="container-page py-8">
          <nav className="mb-4 flex items-center gap-1.5 text-xs text-slate-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-600">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <Link href="/guides" className="hover:text-brand-600">
              Career Guides
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span className="truncate text-slate-700">{guide.title}</span>
          </nav>
          <h1 className="max-w-3xl text-2xl font-bold text-navy-900 sm:text-3xl">{guide.title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">{guide.intro}</p>
        </div>
      </div>

      <div className="container-page grid grid-cols-1 gap-10 py-10 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {guide.sections.map((section, idx) => (
            <section key={idx}>
              <h2 className="text-lg font-bold text-navy-900">{section.heading}</h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm leading-relaxed text-slate-600">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2">
                    {section.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        <aside className="space-y-6">
          {(relatedCategory || relatedCountry) && (
            <div className="rounded-2xl border-2 border-brand-100 bg-brand-50 p-5">
              <h3 className="text-sm font-bold text-navy-900">Related Openings</h3>
              <p className="mt-1 text-xs text-slate-600">
                Browse current listings related to this guide.
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                {relatedCategory && (
                  <Link
                    href={`/categories/${relatedCategory.slug}`}
                    className="inline-flex items-center justify-between rounded-lg border border-brand-200 bg-white px-3.5 py-2.5 text-sm font-medium text-navy-900 hover:border-brand-400"
                  >
                    {relatedCategory.name} Jobs
                    <ArrowRight className="h-3.5 w-3.5 text-brand-600" aria-hidden />
                  </Link>
                )}
                {relatedCountry && (
                  <Link
                    href={`/locations/${relatedCountry.slug}`}
                    className="inline-flex items-center justify-between rounded-lg border border-brand-200 bg-white px-3.5 py-2.5 text-sm font-medium text-navy-900 hover:border-brand-400"
                  >
                    Jobs in {relatedCountry.name}
                    <ArrowRight className="h-3.5 w-3.5 text-brand-600" aria-hidden />
                  </Link>
                )}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-semibold text-slate-900">More Guides</h3>
            <div className="mt-4 flex flex-col gap-3">
              {otherGuides.map((g) => (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="text-sm font-medium text-slate-700 hover:text-brand-600"
                >
                  {g.title}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

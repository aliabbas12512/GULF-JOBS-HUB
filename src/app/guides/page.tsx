import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { guides } from "@/lib/guides/data";

export const metadata: Metadata = {
  title: "Career Guides & Resources",
  description:
    "Practical career guides for job seekers in Saudi Arabia and the Gulf: CV tips, interview preparation, role guides and city-by-city job search advice.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return (
    <div className="container-page py-12 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
          <BookOpen className="h-3.5 w-3.5" aria-hidden />
          Career Guides
        </span>
        <h1 className="mt-4 text-3xl font-bold text-navy-900 sm:text-4xl">Career Guides &amp; Resources</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Practical, no-nonsense guides for job seekers targeting Saudi Arabia and the wider Gulf - from
          writing a CV Gulf employers actually read, to what to expect in specific roles and cities.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand-300 hover:shadow-md"
          >
            <h2 className="text-base font-bold text-navy-900 group-hover:text-brand-700">{guide.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{guide.description}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
              Read guide
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

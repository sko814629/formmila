import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Lightbulb } from "lucide-react";
import { GUIDES, getGuideBySlug } from "@/data/guides";
import { ShareAndMockTestBar } from "@/components/ShareAndMockTestBar";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.summary,
    alternates: { canonical: `/guide/${guide.slug}` },
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8">
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-[#0B2D5B]">
            Home
          </Link>
          <span>/</span>
          <Link href="/guide" className="hover:text-[#0B2D5B]">
            Guide
          </Link>
          <span>/</span>
          <span className="text-[#EA580C]">{guide.category}</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0B2D5B] leading-tight">
          {guide.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          {guide.summary}
        </p>

        <div className="flex items-start gap-2.5 rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm text-slate-800">
          <Lightbulb className="h-5 w-5 shrink-0 text-[#EA580C] mt-0.5" />
          <span>
            <strong>Quick Tip:</strong> {guide.quickTip}
          </span>
        </div>
      </div>

      {/* Recommended Tools at Top */}
      <div className="flex flex-wrap gap-2.5">
        {guide.recommendedTools.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#C2410C]"
          >
            {t.label} <ArrowRight className="h-4 w-4" />
          </Link>
        ))}
      </div>

      <div className="space-y-6">
        {guide.sections.map((sec, idx) => (
          <section
            key={idx}
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3"
          >
            <h2 className="text-lg sm:text-xl font-bold text-[#0B2D5B]">
              {sec.heading}
            </h2>
            <ul className="space-y-2 text-sm sm:text-base text-slate-700 list-disc pl-5">
              {sec.points.map((pt, pIdx) => (
                <li key={pIdx}>{pt}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <ShareAndMockTestBar toolTitle={guide.title} />
    </article>
  );
}

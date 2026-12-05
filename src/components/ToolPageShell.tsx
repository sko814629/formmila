import Link from "next/link";
import { CheckCircle2, HelpCircle, ArrowRight } from "lucide-react";
import { TOOLS, ToolInfo } from "@/data/tools";
import { PrivacyBanner } from "./PrivacyBanner";
import { ShareAndMockTestBar } from "./ShareAndMockTestBar";

interface ToolPageShellProps {
  tool: ToolInfo;
  children: React.ReactNode;
}

export function ToolPageShell({ tool, children }: ToolPageShellProps) {
  const relatedTools = tool.relatedSlugs
    .map((slug) => TOOLS.find((t) => t.slug === slug))
    .filter((t): t is ToolInfo => Boolean(t));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header + 2-Line Quick Answer (SEO Checklist) */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <Link href="/" className="text-slate-500 hover:text-[#0B2D5B]">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[#C2410C]">
            {tool.badge}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B2D5B]">
          {tool.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed bg-slate-50 border-l-4 border-[#EA580C] px-4 py-3 rounded-r-xl">
          {tool.quickAnswer}
        </p>
        <PrivacyBanner />
      </div>

      {/* Main Tool Right at Top */}
      <section aria-label={tool.title}>{children}</section>

      {/* WhatsApp Share & Exam Practice Link */}
      <ShareAndMockTestBar toolTitle={tool.title} />

      {/* 3-Step Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
        <h2 className="text-lg sm:text-xl font-bold text-[#0B2D5B] mb-4">
          Kaise Use Karein? (3 Asaan Step)
        </h2>
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {tool.steps.map((step, idx) => (
            <li
              key={idx}
              className="flex gap-3 rounded-xl bg-slate-50 p-4 border border-slate-100"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B2D5B] text-sm font-bold text-white">
                {idx + 1}
              </span>
              <p className="text-sm font-medium text-slate-800 leading-relaxed">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-[#0B2D5B]">
            Is Exam ke Aur Zaroori Tools
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {relatedTools.map((rel) => (
              <Link
                key={rel.id}
                href={rel.slug}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:border-[#EA580C] hover:shadow-md transition-all"
              >
                <div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#EA580C]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {rel.badge}
                  </span>
                  <h3 className="mt-1 font-bold text-[#0B2D5B] group-hover:text-[#EA580C]">
                    {rel.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">{rel.hindiTagline}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0B2D5B]">
                  Tool Kholein <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* FAQ Section in Hindi */}
      <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-[#EA580C]" />
          <h2 className="text-lg sm:text-xl font-bold text-[#0B2D5B]">
            Aksar Pooche Jaane Wale Sawal (FAQ)
          </h2>
        </div>
        <div className="space-y-3">
          {tool.faqs.map((faq, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group rounded-xl border border-slate-200 bg-white p-4"
            >
              <summary className="cursor-pointer list-none font-bold text-slate-900 flex items-center justify-between gap-2 text-sm sm:text-base">
                <span>{faq.q}</span>
                <span className="text-[#EA580C] text-lg font-bold group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-2.5">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

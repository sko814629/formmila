import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, HelpCircle, ArrowRight } from "lucide-react";
import { EXAM_PRESETS, getExamBySlug } from "@/lib/presets";
import { PrivacyBanner } from "@/components/PrivacyBanner";
import { ExamToolTabs } from "@/components/ExamToolTabs";
import { ShareAndMockTestBar } from "@/components/ShareAndMockTestBar";

export function generateStaticParams() {
  return EXAM_PRESETS.map((exam) => ({
    examSlug: exam.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ examSlug: string }>;
}): Promise<Metadata> {
  const { examSlug } = await params;
  const exam = getExamBySlug(examSlug);
  if (!exam) return {};

  return {
    title: exam.seoTitle,
    description: exam.seoDescription,
    alternates: { canonical: `/${exam.slug}` },
  };
}

export default async function ExamDetailPage({
  params,
}: {
  params: Promise<{ examSlug: string }>;
}) {
  const { examSlug } = await params;
  const exam = getExamBySlug(examSlug);
  if (!exam) notFound();

  const otherExams = EXAM_PRESETS.filter((e) => e.id !== exam.id);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: exam.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* SEO Title + First 2 Lines Exact Answer */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <Link href="/" className="text-slate-500 hover:text-[#0B2D5B]">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <Link href="/exams" className="text-slate-500 hover:text-[#0B2D5B]">
            Exams
          </Link>
          <span className="text-slate-400">/</span>
          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[#0B2D5B]">
            {exam.name}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B2D5B]">
          {exam.seoTitle}
        </h1>
        <p className="text-sm sm:text-base text-slate-800 leading-relaxed bg-slate-50 border-l-4 border-[#EA580C] px-4 py-3 rounded-r-xl">
          {exam.quickAnswer}
        </p>
        <PrivacyBanner />
      </div>

      {/* Seedha Tool Khulega (Pre-filled for this Exam) */}
      <section aria-label={`${exam.name} Tools`}>
        <ExamToolTabs examId={exam.id} examName={exam.name} />
      </section>

      <ShareAndMockTestBar
        toolTitle={`${exam.name} Photo & Signature Tool`}
        shareMessage={`${exam.name} form ke liye sahi KB me photo aur signature 30 second me resize karein (bilkul free): `}
      />

      {/* Exam Requirements Table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-[#0B2D5B]">
          {exam.fullName} — Photo, Signature & Document Niyam
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-[#0B2D5B] text-white">
                <th className="p-3 rounded-tl-xl">Document</th>
                <th className="p-3">Dimension / Size</th>
                <th className="p-3">File Size (KB)</th>
                <th className="p-3 rounded-tr-xl">Zaroori Baat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="p-3 font-bold text-[#0B2D5B]">Passport Photo</td>
                <td className="p-3">
                  {exam.photo.widthCm} × {exam.photo.heightCm} cm ({exam.photo.widthPx}×
                  {exam.photo.heightPx} px)
                </td>
                <td className="p-3 font-bold text-emerald-700">
                  {exam.photo.minKb} – {exam.photo.maxKb} KB
                </td>
                <td className="p-3 text-slate-700">{exam.photo.notes}</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#0B2D5B]">Signature</td>
                <td className="p-3">
                  {exam.signature.widthCm} × {exam.signature.heightCm} cm (
                  {exam.signature.widthPx}×{exam.signature.heightPx} px)
                </td>
                <td className="p-3 font-bold text-emerald-700">
                  {exam.signature.minKb} – {exam.signature.maxKb} KB
                </td>
                <td className="p-3 text-slate-700">{exam.signature.notes}</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#0B2D5B]">Document PDF</td>
                <td className="p-3">A4 PDF</td>
                <td className="p-3 font-bold text-emerald-700">
                  Max {exam.documentPdf.maxKb} KB
                </td>
                <td className="p-3 text-slate-700">{exam.documentPdf.notes}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs sm:text-sm text-amber-900">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
          <span>{exam.notificationNote}</span>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/pdf-compressor"
            className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-[#0B2D5B] hover:bg-slate-50"
          >
            PDF Compressor ({exam.documentPdf.maxKb} KB) →
          </Link>
          <Link
            href="/photo-with-name-date"
            className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-[#0B2D5B] hover:bg-slate-50"
          >
            Photo par Name & Date Jodein →
          </Link>
          <Link
            href="/image-to-pdf"
            className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-[#0B2D5B] hover:bg-slate-50"
          >
            Certificates se PDF Banayein →
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-[#EA580C]" />
          <h2 className="text-lg sm:text-xl font-bold text-[#0B2D5B]">
            {exam.name} Photo & Signature FAQs
          </h2>
        </div>
        <div className="space-y-3">
          {exam.faqs.map((faq, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group rounded-xl border border-slate-200 bg-white p-4"
            >
              <summary className="cursor-pointer list-none font-bold text-slate-900 flex items-center justify-between gap-2 text-sm sm:text-base">
                <span>{faq.q}</span>
                <span className="text-[#EA580C] text-lg font-bold">+</span>
              </summary>
              <p className="mt-2.5 text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-2.5">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Other Exam Pages (Internal Linking for Google SEO) */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-[#0B2D5B]">
          Doosre Exams ke Photo Size Pages
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {otherExams.map((other) => (
            <Link
              key={other.id}
              href={`/${other.slug}`}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-[#EA580C] transition-colors"
            >
              <div>
                <span className="block font-bold text-sm text-[#0B2D5B]">
                  {other.name}
                </span>
                <span className="block text-xs text-slate-500">
                  Photo: {other.photo.minKb}–{other.photo.maxKb} KB
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-[#EA580C]" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

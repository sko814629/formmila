import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: "Sarkari Form Guide & Tips (Hindi)",
  description:
    "Sarkari form bharte samay photo, signature aur PDF reject hone se bachne ke asaan Hindi guides aur tips.",
  alternates: { canonical: "/guide" },
};

export default function GuideIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#C2410C] border border-orange-200">
          <BookOpen className="h-3.5 w-3.5" />
          Hindi Form Guide
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2D5B]">
          Sarkari Form Bharne ke Zaroori Guides
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Photo, signature aur certificate PDF se judi galtiyan aur unka 30-second solution.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guide/${guide.slug}`}
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-[#EA580C] hover:shadow-md transition-all space-y-2"
          >
            <div className="flex items-center gap-3 text-xs font-bold text-[#EA580C]">
              <span>{guide.category}</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500">{guide.readTime}</span>
            </div>
            <h2 className="text-xl font-extrabold text-[#0B2D5B] group-hover:text-[#EA580C]">
              {guide.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {guide.summary}
            </p>
            <span className="pt-2 inline-flex items-center gap-1 text-sm font-bold text-[#0B2D5B]">
              Poora Guide Padhein <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

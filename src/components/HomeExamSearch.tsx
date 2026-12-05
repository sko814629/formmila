"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { EXAM_PRESETS } from "@/lib/presets";

export function HomeExamSearch() {
  const [query, setQuery] = useState("");

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return EXAM_PRESETS.filter(
      (ex) =>
        ex.name.toLowerCase().includes(q) ||
        ex.fullName.toLowerCase().includes(q) ||
        ex.category.toLowerCase().includes(q) ||
        ex.searchKeywords.some((kw) => kw.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Apna exam search karein — jaise RRB NTPC, SSC, UPSC, Bank, Police..."
          aria-label="Exam search karein"
          className="w-full rounded-2xl border-2 border-white/30 bg-white py-4 pl-12 pr-4 text-sm sm:text-base font-semibold text-slate-900 placeholder:text-slate-400 shadow-lg focus:border-[#EA580C] focus:outline-none"
        />

        {query.trim().length > 0 && (
          <div className="absolute left-0 right-0 top-full z-20 mt-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl text-left">
            {matches.length === 0 ? (
              <div className="p-3 text-sm text-slate-600">
                Koi direct exam preset nahi mila —{" "}
                <Link
                  href="/photo-resizer"
                  className="font-bold text-[#EA580C] hover:underline"
                >
                  Custom Photo Resizer kholein →
                </Link>
              </div>
            ) : (
              matches.map((ex) => (
                <Link
                  key={ex.id}
                  href={`/${ex.slug}`}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 hover:bg-orange-50"
                >
                  <div>
                    <span className="block text-sm font-bold text-[#0B2D5B]">
                      {ex.name}
                    </span>
                    <span className="block text-xs text-slate-500">
                      Photo: {ex.photo.minKb}–{ex.photo.maxKb} KB • Sign:{" "}
                      {ex.signature.minKb}–{ex.signature.maxKb} KB
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#EA580C]" />
                </Link>
              ))
            )}
          </div>
        )}
      </div>

      {/* Popular Exam Chips */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-semibold text-blue-200">Popular:</span>
        {EXAM_PRESETS.filter((e) => e.popular).map((ex) => (
          <Link
            key={ex.id}
            href={`/${ex.slug}`}
            className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white border border-white/20 hover:bg-[#EA580C] hover:border-[#EA580C] transition-colors"
          >
            {ex.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

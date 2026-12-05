"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { EXAM_PRESETS } from "@/lib/presets";

const CATEGORIES = ["Sabhi", "RRB", "SSC", "UPSC", "Bank", "Police"];

export function ExamsDirectoryClient() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Sabhi");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return EXAM_PRESETS.filter((ex) => {
      const catMatch = category === "Sabhi" || ex.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        ex.name.toLowerCase().includes(q) ||
        ex.fullName.toLowerCase().includes(q) ||
        ex.searchKeywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [search, category]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Exam search karein (RRB, SSC, UPSC, Police...)"
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm font-semibold focus:border-[#0B2D5B] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                category === cat
                  ? "bg-[#0B2D5B] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center space-y-3">
          <p className="font-bold text-slate-700">
            Is search ke liye koi exam preset nahi mila.
          </p>
          <Link
            href="/photo-resizer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-bold text-white"
          >
            Custom Photo Resizer Use Karein <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((exam) => (
            <Link
              key={exam.id}
              href={`/${exam.slug}`}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#EA580C] hover:shadow-md transition-all space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#0B2D5B]">
                    {exam.category}
                  </span>
                  <span className="text-xs font-bold text-emerald-700">
                    {exam.photo.minKb}–{exam.photo.maxKb} KB
                  </span>
                </div>
                <h2 className="text-lg font-extrabold text-[#0B2D5B]">
                  {exam.name}
                </h2>
                <p className="text-xs text-slate-600">{exam.fullName}</p>
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-700">
                <div className="flex justify-between">
                  <span>Photo:</span>
                  <strong>
                    {exam.photo.widthCm}×{exam.photo.heightCm} cm ({exam.photo.minKb}–
                    {exam.photo.maxKb} KB)
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Signature:</span>
                  <strong>
                    {exam.signature.minKb}–{exam.signature.maxKb} KB
                  </strong>
                </div>
                <span className="pt-1 inline-flex items-center gap-1 font-bold text-[#EA580C]">
                  Seedha Tool Kholein <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ShieldCheck, ChevronDown } from "lucide-react";
import { TOOLS } from "@/data/tools";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B2D5B] text-white font-bold text-lg shadow-sm">
            FM
          </span>
          <div className="leading-tight">
            <span className="block text-xl font-extrabold tracking-tight text-[#0B2D5B]">
              Form<span className="text-[#EA580C]">Mitra</span>
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-slate-500">
              Sarkari Form Tools • 100% Free
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          <div className="relative">
            <button
              type="button"
              onClick={() => setToolsOpen((v) => !v)}
              onBlur={() => setTimeout(() => setToolsOpen(false), 180)}
              className="flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-[#0B2D5B]"
            >
              Saare Tools
              <ChevronDown className="h-4 w-4" />
            </button>
            {toolsOpen && (
              <div className="absolute left-0 mt-1.5 w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                {TOOLS.map((tool) => (
                  <Link
                    key={tool.id}
                    href={tool.slug}
                    className="block rounded-xl px-3 py-2 text-sm hover:bg-orange-50"
                    onClick={() => setToolsOpen(false)}
                  >
                    <span className="block font-semibold text-[#0B2D5B]">
                      {tool.title}
                    </span>
                    <span className="block text-xs text-slate-500">
                      {tool.hindiTagline}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/exams"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-[#0B2D5B]"
          >
            Saare Exams
          </Link>
          <Link
            href="/guide"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-[#0B2D5B]"
          >
            Form Guide
          </Link>
          <Link
            href="/photo-resizer"
            className="ml-2 inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#C2410C] transition-colors"
          >
            Photo Resize Karein
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Menu kholein"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-[#0B2D5B] md:hidden hover:bg-slate-50"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Trust Strip */}
      <div className="border-t border-slate-100 bg-emerald-50/70 px-4 py-1.5 text-center text-xs font-medium text-emerald-900">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
          Bina login • Bilkul free • Aapki photo aapke phone me hi rehti hai
        </span>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg md:hidden">
          <div className="space-y-1.5">
            <p className="px-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              Main Tools
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {TOOLS.map((tool) => (
                <Link
                  key={tool.id}
                  href={tool.slug}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0B2D5B] active:bg-orange-50"
                >
                  <span>{tool.title}</span>
                  <span className="text-xs font-medium text-[#EA580C]">Kholein →</span>
                </Link>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
              <Link
                href="/exams"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[#0B2D5B] px-4 py-3 text-center text-sm font-bold text-white"
              >
                Saare Exams
              </Link>
              <Link
                href="/guide"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-slate-300 px-4 py-3 text-center text-sm font-bold text-slate-800"
              >
                Form Guide
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

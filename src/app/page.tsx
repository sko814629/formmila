import Link from "next/link";
import {
  Image as ImageIcon,
  PenTool,
  Minimize2,
  FileDown,
  UserCheck,
  Calendar,
  FilePlus2,
  Percent,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  ExternalLink,
} from "lucide-react";
import { TOOLS } from "@/data/tools";
import { GUIDES } from "@/data/guides";
import { EXAM_PRESETS, SITE_CONFIG } from "@/lib/presets";
import { HomeExamSearch } from "@/components/HomeExamSearch";

const TOOL_ICONS: Record<string, React.ReactNode> = {
  "photo-resizer": <ImageIcon className="h-6 w-6" />,
  "signature-resizer": <PenTool className="h-6 w-6" />,
  "image-compressor": <Minimize2 className="h-6 w-6" />,
  "pdf-compressor": <FileDown className="h-6 w-6" />,
  "photo-with-name-date": <UserCheck className="h-6 w-6" />,
  "age-calculator": <Calendar className="h-6 w-6" />,
  "image-to-pdf": <FilePlus2 className="h-6 w-6" />,
  "percentage-calculator": <Percent className="h-6 w-6" />,
};

export default function HomePage() {
  return (
    <div className="space-y-12 pb-14">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#0B2D5B] to-[#123D78] px-4 py-10 sm:py-14 text-white">
        <div className="mx-auto max-w-5xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-orange-300 border border-white/15">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            Bina Sign-up • Bilkul Free • 30 Second me Kaam Khatm
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Sarkari Form ke liye{" "}
            <span className="text-orange-400">Photo, Signature aur PDF</span>{" "}
            Tools
          </h1>

          <p className="mx-auto max-w-2xl text-sm sm:text-lg text-blue-100 leading-relaxed">
            Apna exam chunein — RRB NTPC, SSC, UPSC, Bank ya Police. Website
            khud sahi size (cm/pixel) aur sahi KB me file tayyar karke download
            de degi.
          </p>

          <HomeExamSearch />

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/photo-resizer"
              className="min-h-12 inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-base font-extrabold text-white shadow-lg hover:bg-[#C2410C] transition-colors"
            >
              Photo Resize Karein <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/signature-resizer"
              className="min-h-12 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-extrabold text-[#0B2D5B] shadow-md hover:bg-slate-100 transition-colors"
            >
              Signature Banayein
            </Link>
          </div>
        </div>
      </section>

      {/* All 8 Tools Grid */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2D5B]">
              Sabhi 8 Free Sarkari Form Tools
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Mobile aur computer dono par bina login ke 100% browser me chalte hain
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1 self-start sm:self-auto">
            <ShieldCheck className="h-4 w-4" />
            Photo phone me hi rehti hai
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TOOLS.map((tool) => (
            <Link
              key={tool.id}
              href={tool.slug}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#EA580C] hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B2D5B]/10 text-[#0B2D5B] group-hover:bg-[#EA580C] group-hover:text-white transition-colors">
                    {TOOL_ICONS[tool.id]}
                  </span>
                  <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold text-[#C2410C] border border-orange-200">
                    {tool.badge}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-[#0B2D5B] group-hover:text-[#EA580C]">
                  {tool.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {tool.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#0B2D5B] group-hover:text-[#EA580C]">
                Tool Kholein <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 30 Second User Flow */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl bg-orange-50/70 border border-orange-200 p-6 sm:p-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-extrabold text-[#0B2D5B]">
              Cyber Cafe ke 50–100 Rupaye Bachayein
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              KB, pixel aur cm yaad rakhne ki zaroorat nahi — sirf 3 step me kaam khatm
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                step: "1. Upload Karein",
                desc: "Gallery se photo chunein ya mobile camera se seedha photo khinchein.",
              },
              {
                step: "2. Exam Preset Chunein",
                desc: "RRB NTPC, SSC, UPSC ya Bank select karein — size & KB khud set ho jayega.",
              },
              {
                step: "3. 1-Click Download",
                desc: "Before/After preview aur exact KB dekh kar turant file download karein.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white p-5 border border-orange-100 shadow-sm space-y-1.5"
              >
                <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#EA580C]">
                  <CheckCircle2 className="h-4 w-4" />
                  {item.step}
                </span>
                <p className="text-sm text-slate-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Specific SEO Pages */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0B2D5B]">
              Exam-Wise Photo & Signature Presets
            </h2>
            <p className="text-sm text-slate-600">
              Seedha apne exam ke niyam aur ready-to-use tool page par jayein
            </p>
          </div>
          <Link
            href="/exams"
            className="text-sm font-bold text-[#EA580C] hover:underline shrink-0"
          >
            Saare Exams →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EXAM_PRESETS.map((exam) => (
            <Link
              key={exam.id}
              href={`/${exam.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#0B2D5B] hover:shadow-md transition-all space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#0B2D5B]">
                  {exam.category}
                </span>
                <span className="text-xs font-bold text-[#EA580C]">
                  Tool Kholein →
                </span>
              </div>
              <div>
                <h3 className="font-extrabold text-[#0B2D5B] text-base">
                  {exam.name} Photo & Signature Size
                </h3>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                  {exam.quickAnswer}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-[11px] font-bold text-slate-700 pt-1">
                <span className="rounded-md bg-slate-100 px-2 py-1">
                  Photo: {exam.photo.minKb}–{exam.photo.maxKb} KB
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-1">
                  Sign: {exam.signature.minKb}–{exam.signature.maxKb} KB
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Guides + Exam Practice Cross-Promo */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-[#0B2D5B] flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#EA580C]" />
              Form Bharne ke Zaroori Guides
            </h2>
            <Link
              href="/guide"
              className="text-sm font-bold text-[#EA580C] hover:underline"
            >
              Sabhi Guides →
            </Link>
          </div>
          <div className="space-y-3">
            {GUIDES.map((g) => (
              <Link
                key={g.slug}
                href={`/guide/${g.slug}`}
                className="block rounded-2xl border border-slate-200 bg-white p-4 hover:border-[#0B2D5B] transition-colors"
              >
                <span className="text-xs font-bold text-[#EA580C]">
                  {g.category} • {g.readTime}
                </span>
                <h3 className="mt-1 font-bold text-[#0B2D5B]">{g.title}</h3>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                  {g.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#0B2D5B] p-6 text-white flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="rounded-full bg-orange-500/20 px-3 py-1 text-xs font-bold text-orange-300 border border-orange-400/30">
              Taiyari Bhi Karein
            </span>
            <h3 className="text-2xl font-extrabold leading-snug">
              Form Bharne ke Baad Free Mock Test Dein!
            </h3>
            <p className="text-sm text-blue-100 leading-relaxed">
              RRB NTPC, SSC CGL, CHSL aur Police exams ke liye daily practice
              sets aur mock tests Exam Practice website par solve karein.
            </p>
          </div>
          <a
            href={SITE_CONFIG.examPracticeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#C2410C]"
          >
            Exam Practice Par Jayein
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}

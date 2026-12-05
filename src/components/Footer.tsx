import Link from "next/link";
import { ShieldCheck, ExternalLink } from "lucide-react";
import { TOOLS } from "@/data/tools";
import { EXAM_PRESETS, SITE_CONFIG } from "@/lib/presets";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#071E3D] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EA580C] text-white font-bold">
                FM
              </span>
              <span className="text-xl font-extrabold text-white">
                Form<span className="text-orange-400">Mitra</span>
              </span>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              Sarkari naukri ka form bharne wale students ke liye 100% free
              photo, signature aur PDF tools.
            </p>
            <div className="inline-flex items-start gap-2 rounded-xl bg-white/10 p-3 text-xs text-emerald-200">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
              <span>
                Aapki photo aur PDF aapke phone / browser me hi process hoti
                hai. Server par save nahi hoti.
              </span>
            </div>
          </div>

          {/* 8 Tools */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-orange-300">
              All 8 Tools
            </h3>
            <ul className="space-y-2 text-sm">
              {TOOLS.map((tool) => (
                <li key={tool.id}>
                  <Link
                    href={tool.slug}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {tool.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Exam Presets */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-orange-300">
              Exam Pages
            </h3>
            <ul className="space-y-2 text-sm">
              {EXAM_PRESETS.map((exam) => (
                <li key={exam.id}>
                  <Link
                    href={`/${exam.slug}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {exam.name} Photo Size
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/exams"
                  className="font-semibold text-orange-300 hover:text-orange-200"
                >
                  Saare Exams Dekhein →
                </Link>
              </li>
            </ul>
          </div>

          {/* Info & Practice */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-orange-300">
              Zaroori Pages
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/guide" className="text-slate-300 hover:text-white">
                  Form Bharne ke Guides
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 hover:text-white">
                  About FormMitra
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-slate-300 hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="text-slate-300 hover:text-white"
                >
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>

            <a
              href={SITE_CONFIG.examPracticeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#C2410C]"
            >
              Free Mock Test Dein
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} FormMitra. Students ki madad ke liye
            banaya gaya.
          </p>
          <p>
            Note: Kisi bhi exam me upload karne se pehle official notification
            PDF se size zaroor verify karein.
          </p>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About FormMitra - Sarkari Form Tools",
  description:
    "FormMitra ek free mobile-first website hai jo students ko bina cyber cafe gaye photo, signature aur PDF resize karne me madad karti hai.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2D5B]">
        About FormMitra
      </h1>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
        <p>
          <strong>FormMitra</strong> sarkari naukri (SSC, RRB NTPC, UPSC,
          Bank, Police aur State exams) ka form bharne wale students ke liye
          banaya gaya ek 100% free online tools platform hai.
        </p>
        <p>
          Har exam ka photo size, signature KB aur PDF limit alag hota hai.
          Mobile se form bharne wale students ko cyber cafe jaakar 50–100 rupaye
          sirf ek photo resize karwane ke liye dene padte the. FormMitra is
          pareshani ko 30 second me khatm karta hai.
        </p>

        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3">
          <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-700 mt-0.5" />
          <div>
            <h2 className="font-bold text-emerald-950">
              100% Privacy & Browser Processing
            </h2>
            <p className="text-sm text-emerald-900 mt-1">
              FormMitra par aapki koi bhi photo, signature ya certificate PDF
              kisi server par upload nahi hoti. Saara kaam aapke hi phone ya
              computer ke browser me hota hai.
            </p>
          </div>
        </div>

        <ul className="space-y-2 pt-2">
          {[
            "Bina login aur bina sign-up ke sabhi 8 tools free",
            "Exam-wise presets (RRB, SSC, UPSC, IBPS Bank, Police)",
            "Mobile-first fast design jo kam internet par bhi chalta hai",
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-2 font-medium">
              <CheckCircle2 className="h-4 w-4 text-[#EA580C] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="pt-3">
          <Link
            href="/photo-resizer"
            className="inline-flex items-center rounded-xl bg-[#EA580C] px-5 py-3 text-sm font-bold text-white hover:bg-[#C2410C]"
          >
            Tools Use Karein →
          </Link>
        </div>
      </div>
    </div>
  );
}

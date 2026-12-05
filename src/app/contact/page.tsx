import type { Metadata } from "next";
import { Mail, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/presets";

export const metadata: Metadata = {
  title: "Contact Us - FormMitra",
  description:
    "Naye exam preset jodne, kisi galat size ki jankari dene ya sujhav bhejne ke liye FormMitra se sampark karein.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2D5B]">
        Contact Us (Sampark Karein)
      </h1>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        <p>
          Agar kisi exam ka photo ya signature size badal gaya hai, ya aap koi
          naya exam preset FormMitra par judwana chahte hain, to humein zaroor
          batayein. Hum usi din preset update karne ki koshish karte hain.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-[#0B2D5B]">
              <Mail className="h-5 w-5 text-[#EA580C]" />
              Email Support
            </div>
            <p className="text-sm font-semibold text-slate-800">
              {SITE_CONFIG.contactEmail}
            </p>
            <p className="text-xs text-slate-500">
              Exam notification PDF link ke saath email bhej sakte hain.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-[#0B2D5B]">
              <MessageSquare className="h-5 w-5 text-[#EA580C]" />
              Instagram
            </div>
            <p className="text-sm font-semibold text-slate-800">
              {SITE_CONFIG.instagramHandle}
            </p>
            <p className="text-xs text-slate-500">
              Naye tools aur exam updates ke liye follow aur message karein.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

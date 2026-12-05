import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "Disclaimer - FormMitra",
  description:
    "FormMitra Disclaimer: Exam ke photo/signature size official notification PDF se zaroor verify karein.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2D5B]">
        Disclaimer
      </h1>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 flex items-start gap-3">
        <AlertTriangle className="h-6 w-6 shrink-0 text-amber-700 mt-0.5" />
        <p className="text-sm sm:text-base font-semibold text-amber-950">
          FormMitra par diye gaye exam presets students ki madad ke liye hain.
          Kisi bhi sarkari form me final upload karne se pehle us exam ke latest
          Official Notification PDF se photo size, KB aur cut-off date zaroor
          verify karein.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
        <p>
          FormMitra kisi bhi sarkari sanstha (SSC, RRB, UPSC, IBPS, Police Board)
          se adhikarik roop se juda hua nahi hai. Yeh ek independent student
          utility website hai.
        </p>
        <p>
          Exam boards har naye notification me photo dimensions, file size (KB)
          ya age cut-off date badal sakte hain. Agar aapko kisi preset me koi
          badlav dikhe, to aap Custom Size option use kar sakte hain aur Contact
          page par humein update bhej sakte hain.
        </p>
      </div>
    </div>
  );
}

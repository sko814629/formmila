import type { Metadata } from "next";
import { ExamsDirectoryClient } from "@/components/ExamsDirectoryClient";
import { PrivacyBanner } from "@/components/PrivacyBanner";

export const metadata: Metadata = {
  title: "Saare Sarkari Exams - Photo & Signature Size Presets",
  description:
    "SSC, RRB NTPC, UPSC, IBPS Bank aur State Police sabhi exams ke photo size, signature KB aur age calculation presets ek jagah.",
  alternates: { canonical: "/exams" },
};

export default function ExamsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div className="space-y-3">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2D5B]">
          Saare Sarkari Exams ke Photo & Signature Presets
        </h1>
        <p className="text-sm sm:text-base text-slate-700 max-w-3xl">
          Apna exam chunein aur seedha us exam ke preset ke saath Photo Resizer,
          Signature Resizer aur Age Calculator kholein.
        </p>
        <PrivacyBanner />
      </div>

      <ExamsDirectoryClient />
    </div>
  );
}

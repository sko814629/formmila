"use client";

import { Share2, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/presets";

interface ShareAndMockTestBarProps {
  toolTitle: string;
  shareMessage?: string;
}

export function ShareAndMockTestBar({
  toolTitle,
  shareMessage,
}: ShareAndMockTestBarProps) {
  const handleWhatsAppShare = () => {
    const url = typeof window !== "undefined" ? window.location.href : SITE_CONFIG.siteUrl;
    const text =
      shareMessage ||
      `${toolTitle} - Sarkari form ke liye bina login free photo/PDF tool! Yahan se 30 second me tayyar karein: ${url}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <button
        type="button"
        onClick={handleWhatsAppShare}
        className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm sm:text-base font-bold text-white shadow-sm hover:bg-[#15803D] active:scale-[0.99] transition-all cursor-pointer"
      >
        <Share2 className="h-5 w-5" />
        WhatsApp par Dost ko Bhejein
      </button>

      <a
        href={SITE_CONFIG.examPracticeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-[#0B2D5B] bg-white px-5 py-3 text-sm sm:text-base font-bold text-[#0B2D5B] hover:bg-slate-50 active:scale-[0.99] transition-all"
      >
        Free Mock Test Dein (Exam Practice)
        <ExternalLink className="h-4 w-4" />
      </a>
    </div>
  );
}

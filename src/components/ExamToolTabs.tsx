"use client";

import { useState } from "react";
import { Image as ImageIcon, PenTool, Calendar } from "lucide-react";
import { PhotoResizerTool } from "./tools/PhotoResizerTool";
import { SignatureResizerTool } from "./tools/SignatureResizerTool";
import { AgeCalculatorTool } from "./tools/AgeCalculatorTool";

interface ExamToolTabsProps {
  examId: string;
  examName: string;
}

export function ExamToolTabs({ examId, examName }: ExamToolTabsProps) {
  const [tab, setTab] = useState<"photo" | "signature" | "age">("photo");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab("photo")}
          className={`min-h-11 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all cursor-pointer ${
            tab === "photo"
              ? "bg-[#0B2D5B] text-white shadow-sm"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          <ImageIcon className="h-4 w-4" />
          {examName} Photo Resizer
        </button>

        <button
          type="button"
          onClick={() => setTab("signature")}
          className={`min-h-11 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all cursor-pointer ${
            tab === "signature"
              ? "bg-[#0B2D5B] text-white shadow-sm"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          <PenTool className="h-4 w-4" />
          {examName} Signature Resizer
        </button>

        <button
          type="button"
          onClick={() => setTab("age")}
          className={`min-h-11 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all cursor-pointer ${
            tab === "age"
              ? "bg-[#0B2D5B] text-white shadow-sm"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          <Calendar className="h-4 w-4" />
          {examName} Age Calculator
        </button>
      </div>

      {tab === "photo" && <PhotoResizerTool defaultExamId={examId} />}
      {tab === "signature" && <SignatureResizerTool defaultExamId={examId} />}
      {tab === "age" && <AgeCalculatorTool defaultExamId={examId} />}
    </div>
  );
}

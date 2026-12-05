"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2, Copy, Check } from "lucide-react";

type CalcMode = "marks-to-pct" | "pct-to-marks" | "cgpa-to-pct" | "subject-wise";

interface SubjectRow {
  id: string;
  name: string;
  obtained: string;
  total: string;
}

export function PercentageCalculatorTool() {
  const [mode, setMode] = useState<CalcMode>("marks-to-pct");

  // Mode 1: Marks to %
  const [obtainedMarks, setObtainedMarks] = useState<string>("412");
  const [totalMarks, setTotalMarks] = useState<string>("500");

  // Mode 2: % to Marks
  const [inputPct, setInputPct] = useState<string>("76.5");
  const [pctTotalMarks, setPctTotalMarks] = useState<string>("600");

  // Mode 3: CGPA to %
  const [cgpa, setCgpa] = useState<string>("8.4");
  const [multiplier, setMultiplier] = useState<string>("9.5");

  // Mode 4: Subject-wise
  const [subjects, setSubjects] = useState<SubjectRow[]>([
    { id: "1", name: "Hindi", obtained: "82", total: "100" },
    { id: "2", name: "English", obtained: "74", total: "100" },
    { id: "3", name: "Maths", obtained: "88", total: "100" },
    { id: "4", name: "Science", obtained: "79", total: "100" },
    { id: "5", name: "Social Science", obtained: "81", total: "100" },
  ]);

  const [copied, setCopied] = useState(false);

  const computed = useMemo(() => {
    if (mode === "marks-to-pct") {
      const ob = parseFloat(obtainedMarks);
      const tot = parseFloat(totalMarks);
      if (Number.isNaN(ob) || Number.isNaN(tot) || tot <= 0 || ob < 0) {
        return { valid: false, mainValue: "-", subText: "Sahi marks daalein" };
      }
      const pct = (ob / tot) * 100;
      const division =
        pct >= 60 ? "1st Division" : pct >= 45 ? "2nd Division" : pct >= 33 ? "3rd Division" : "Below 33%";
      return {
        valid: true,
        mainValue: `${pct.toFixed(2)}%`,
        copyValue: pct.toFixed(2),
        subText: `${ob} / ${tot} marks • ${division}`,
      };
    }

    if (mode === "pct-to-marks") {
      const p = parseFloat(inputPct);
      const tot = parseFloat(pctTotalMarks);
      if (Number.isNaN(p) || Number.isNaN(tot) || tot <= 0 || p < 0) {
        return { valid: false, mainValue: "-", subText: "Sahi percentage daalein" };
      }
      const marks = (p / 100) * tot;
      return {
        valid: true,
        mainValue: `${marks.toFixed(2)} Marks`,
        copyValue: marks.toFixed(2),
        subText: `${p}% of ${tot} Total Marks (Round: ${Math.round(marks)})`,
      };
    }

    if (mode === "cgpa-to-pct") {
      const c = parseFloat(cgpa);
      const m = parseFloat(multiplier);
      if (Number.isNaN(c) || Number.isNaN(m) || c < 0 || m <= 0) {
        return { valid: false, mainValue: "-", subText: "Sahi CGPA daalein" };
      }
      const pct = Math.min(100, c * m);
      return {
        valid: true,
        mainValue: `${pct.toFixed(2)}%`,
        copyValue: pct.toFixed(2),
        subText: `CGPA ${c} × ${m} formula`,
      };
    }

    // subject-wise
    let sumOb = 0;
    let sumTot = 0;
    for (const s of subjects) {
      const ob = parseFloat(s.obtained) || 0;
      const tot = parseFloat(s.total) || 0;
      sumOb += ob;
      sumTot += tot;
    }
    if (sumTot <= 0) {
      return { valid: false, mainValue: "-", subText: "Subjects ke marks daalein" };
    }
    const pct = (sumOb / sumTot) * 100;
    return {
      valid: true,
      mainValue: `${pct.toFixed(2)}%`,
      copyValue: pct.toFixed(2),
      subText: `Total: ${sumOb} / ${sumTot} Marks`,
    };
  }, [mode, obtainedMarks, totalMarks, inputPct, pctTotalMarks, cgpa, multiplier, subjects]);

  const handleCopy = async () => {
    if (!computed.valid || !computed.copyValue) return;
    try {
      await navigator.clipboard.writeText(computed.copyValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm space-y-6">
      {/* Mode Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          { id: "marks-to-pct", label: "Marks se %" },
          { id: "pct-to-marks", label: "% se Marks" },
          { id: "cgpa-to-pct", label: "CGPA se %" },
          { id: "subject-wise", label: "Subject-wise" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id as CalcMode)}
            className={`min-h-11 rounded-xl px-3 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              mode === tab.id
                ? "bg-[#0B2D5B] text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Inputs by Mode */}
      {mode === "marks-to-pct" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-[#0B2D5B] mb-1.5">
              Praapt Ank (Obtained Marks)
            </label>
            <input
              type="number"
              value={obtainedMarks}
              onChange={(e) => setObtainedMarks(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-lg font-bold text-slate-900"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-[#0B2D5B] mb-1.5">
              Kul Ank (Total Marks)
            </label>
            <input
              type="number"
              value={totalMarks}
              onChange={(e) => setTotalMarks(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-lg font-bold text-slate-900"
            />
          </div>
        </div>
      )}

      {mode === "pct-to-marks" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-[#0B2D5B] mb-1.5">
              Percentage (%)
            </label>
            <input
              type="number"
              step="0.01"
              value={inputPct}
              onChange={(e) => setInputPct(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-lg font-bold text-slate-900"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-[#0B2D5B] mb-1.5">
              Kul Ank (Total Marks)
            </label>
            <input
              type="number"
              value={pctTotalMarks}
              onChange={(e) => setPctTotalMarks(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-lg font-bold text-slate-900"
            />
          </div>
        </div>
      )}

      {mode === "cgpa-to-pct" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-[#0B2D5B] mb-1.5">
              Aapka CGPA
            </label>
            <input
              type="number"
              step="0.01"
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-lg font-bold text-slate-900"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-[#0B2D5B] mb-1.5">
              Multiplier (CBSE = 9.5, kuch University = 10)
            </label>
            <input
              type="number"
              step="0.1"
              value={multiplier}
              onChange={(e) => setMultiplier(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-lg font-bold text-slate-900"
            />
          </div>
        </div>
      )}

      {mode === "subject-wise" && (
        <div className="space-y-3">
          {subjects.map((row, idx) => (
            <div key={row.id} className="grid grid-cols-12 gap-2 items-center">
              <input
                type="text"
                placeholder={`Subject ${idx + 1}`}
                value={row.name}
                onChange={(e) =>
                  setSubjects((prev) =>
                    prev.map((r) => (r.id === row.id ? { ...r, name: e.target.value } : r))
                  )
                }
                className="col-span-5 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
              />
              <input
                type="number"
                placeholder="Obtained"
                value={row.obtained}
                onChange={(e) =>
                  setSubjects((prev) =>
                    prev.map((r) =>
                      r.id === row.id ? { ...r, obtained: e.target.value } : r
                    )
                  )
                }
                className="col-span-3 rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold"
              />
              <input
                type="number"
                placeholder="Max"
                value={row.total}
                onChange={(e) =>
                  setSubjects((prev) =>
                    prev.map((r) => (r.id === row.id ? { ...r, total: e.target.value } : r))
                  )
                }
                className="col-span-3 rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold"
              />
              <button
                type="button"
                aria-label="Remove subject"
                onClick={() =>
                  setSubjects((prev) => prev.filter((r) => r.id !== row.id))
                }
                className="col-span-1 flex items-center justify-center rounded-xl border border-red-200 p-2 text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setSubjects((prev) => [
                ...prev,
                {
                  id: String(Date.now()),
                  name: `Subject ${prev.length + 1}`,
                  obtained: "75",
                  total: "100",
                },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#0B2D5B] px-4 py-2 text-xs font-bold text-[#0B2D5B] hover:bg-slate-50 cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Naya Subject Jodein
          </button>
        </div>
      )}

      {/* Result Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 p-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            Form me Bharne ke liye Exact Value
          </span>
          <p className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#0B2D5B]">
            {computed.mainValue}
          </p>
          <p className="mt-1 text-sm font-medium text-slate-700">{computed.subText}</p>
        </div>

        {computed.valid && (
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#C2410C] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" /> Copy Ho Gaya!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> Number Copy Karein
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

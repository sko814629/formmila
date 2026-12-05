"use client";

import { useMemo, useState } from "react";
import { Calendar, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { EXAM_PRESETS, getExamById } from "@/lib/presets";

interface AgeBreakdown {
  years: number;
  months: number;
  days: number;
  totalDays: number;
}

function calculateExactAge(dobIso: string, cutoffIso: string): AgeBreakdown | null {
  if (!dobIso || !cutoffIso) return null;
  const dob = new Date(`${dobIso}T00:00:00`);
  const cutoff = new Date(`${cutoffIso}T00:00:00`);
  if (Number.isNaN(dob.getTime()) || Number.isNaN(cutoff.getTime())) return null;
  if (dob > cutoff) return null;

  let years = cutoff.getFullYear() - dob.getFullYear();
  let months = cutoff.getMonth() - dob.getMonth();
  let days = cutoff.getDate() - dob.getDate();

  if (days < 0) {
    // Days in previous month of cutoff
    const prevMonthLastDay = new Date(
      cutoff.getFullYear(),
      cutoff.getMonth(),
      0
    ).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalDays = Math.round(
    (cutoff.getTime() - dob.getTime()) / (1000 * 60 * 60 * 24)
  );

  return { years, months, days, totalDays };
}

interface AgeCalculatorToolProps {
  defaultExamId?: string;
}

export function AgeCalculatorTool({
  defaultExamId = "rrb-ntpc",
}: AgeCalculatorToolProps) {
  const initialExam = getExamById(defaultExamId) ?? EXAM_PRESETS[0];

  const [selectedExamId, setSelectedExamId] = useState<string>(initialExam.id);
  const [dob, setDob] = useState<string>("2001-05-15");
  const [cutoffDate, setCutoffDate] = useState<string>(
    initialExam.ageLimit.defaultCutoffDate
  );
  const [category, setCategory] = useState<"gen" | "obc" | "scst">("gen");

  const activeExam = useMemo(() => {
    if (selectedExamId === "custom") return null;
    return getExamById(selectedExamId) ?? null;
  }, [selectedExamId]);

  const handleExamChange = (examId: string) => {
    setSelectedExamId(examId);
    const found = getExamById(examId);
    if (found) {
      setCutoffDate(found.ageLimit.defaultCutoffDate);
    }
  };

  const age = useMemo(() => calculateExactAge(dob, cutoffDate), [dob, cutoffDate]);

  const relaxation = category === "obc" ? 3 : category === "scst" ? 5 : 0;

  const eligibility = useMemo(() => {
    if (!age || !activeExam) return null;
    const min = activeExam.ageLimit.minAge;
    const maxWithRelax = activeExam.ageLimit.maxAge + relaxation;

    if (age.years < min) {
      return {
        status: "underage" as const,
        label: `Abhi Minimum Umar (${min} saal) poori nahi hui`,
        detail: `Is exam ke liye kam se kam ${min} saal umar chahiye.`,
      };
    }
    if (age.years > maxWithRelax || (age.years === maxWithRelax && (age.months > 0 || age.days > 0))) {
      return {
        status: "overage" as const,
        label: `Upar ki Limit (${maxWithRelax} saal) se zyada hai`,
        detail: `${category.toUpperCase()} category me max umar ${maxWithRelax} saal hai.`,
      };
    }
    return {
      status: "eligible" as const,
      label: `Eligible! (${min} se ${maxWithRelax} saal ke andar)`,
      detail: activeExam.ageLimit.notes,
    };
  }, [age, activeExam, relaxation, category]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="age-exam-select"
            className="block text-sm font-bold text-[#0B2D5B] mb-1.5"
          >
            1. Exam Chunein (Cut-off Date ke liye)
          </label>
          <select
            id="age-exam-select"
            value={selectedExamId}
            onChange={(e) => handleExamChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-900"
          >
            {EXAM_PRESETS.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.name} ({ex.ageLimit.minAge}–{ex.ageLimit.maxAge} saal)
              </option>
            ))}
            <option value="custom">Custom Cut-off Date</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="age-category"
            className="block text-sm font-bold text-[#0B2D5B] mb-1.5"
          >
            2. Apni Category (Relaxation ke liye)
          </label>
          <select
            id="age-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as "gen" | "obc" | "scst")}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-900"
          >
            <option value="gen">General / EWS (0 saal chhoot)</option>
            <option value="obc">OBC (Non-Creamy Layer: +3 saal)</option>
            <option value="scst">SC / ST (+5 saal)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="age-dob"
            className="flex items-center gap-1.5 text-sm font-bold text-[#0B2D5B] mb-1.5"
          >
            <Calendar className="h-4 w-4 text-[#EA580C]" />
            3. Janm Tithi (Date of Birth)
          </label>
          <input
            id="age-dob"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base font-bold text-slate-900"
          />
        </div>

        <div>
          <label
            htmlFor="age-cutoff"
            className="flex items-center gap-1.5 text-sm font-bold text-[#0B2D5B] mb-1.5"
          >
            <Calendar className="h-4 w-4 text-[#0B2D5B]" />
            4. Exam Cut-off Date (Notification ke hisab se)
          </label>
          <input
            id="age-cutoff"
            type="date"
            value={cutoffDate}
            onChange={(e) => setCutoffDate(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base font-bold text-slate-900"
          />
        </div>
      </div>

      {/* Output Box */}
      {!age ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-800 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 shrink-0" />
          Janm Tithi, Cut-off Date se pehle ki honi chahiye.
        </div>
      ) : (
        <div className="rounded-2xl border-2 border-[#0B2D5B]/15 bg-slate-50 p-5 space-y-4">
          <div className="text-center sm:text-left">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Cut-off Date par Aapki Exact Umar
            </p>
            <div className="mt-2 grid grid-cols-3 gap-3 max-w-lg">
              <div className="rounded-xl bg-[#0B2D5B] p-3 text-center text-white">
                <span className="block text-2xl sm:text-3xl font-extrabold">
                  {age.years}
                </span>
                <span className="text-xs font-semibold text-blue-200">Saal (Years)</span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3 text-center">
                <span className="block text-2xl sm:text-3xl font-extrabold text-[#0B2D5B]">
                  {age.months}
                </span>
                <span className="text-xs font-semibold text-slate-500">Mahine</span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3 text-center">
                <span className="block text-2xl sm:text-3xl font-extrabold text-[#EA580C]">
                  {age.days}
                </span>
                <span className="text-xs font-semibold text-slate-500">Din (Days)</span>
              </div>
            </div>
            <p className="mt-2.5 text-xs font-medium text-slate-600">
              Kul Din: <strong>{age.totalDays.toLocaleString("en-IN")} days</strong>
            </p>
          </div>

          {eligibility && (
            <div
              className={`rounded-xl border p-4 flex items-start gap-3 ${
                eligibility.status === "eligible"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : eligibility.status === "underage"
                  ? "border-amber-200 bg-amber-50 text-amber-900"
                  : "border-red-200 bg-red-50 text-red-900"
              }`}
            >
              {eligibility.status === "eligible" ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
              ) : eligibility.status === "underage" ? (
                <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
              )}
              <div className="text-sm">
                <p className="font-bold">{eligibility.label}</p>
                <p className="mt-0.5 text-xs opacity-90">{eligibility.detail}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

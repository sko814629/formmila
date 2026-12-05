"use client";

import { useRef, useState } from "react";
import { FileText, Upload, Download, AlertCircle, CheckCircle2, Loader2, RefreshCw } from "lucide-react";
import { compressPdfToTargetKb, validatePdfFile, type PdfProcessResult } from "@/lib/pdfProcessor";
import { formatFileSize } from "@/lib/imageProcessor";
import { triggerBlobDownload } from "@/lib/download";

const PDF_KB_PRESETS = [100, 200, 300, 500, 1000];

export function PdfCompressorTool() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [targetKb, setTargetKb] = useState<number>(200);
  const [file, setFile] = useState<File | null>(null);
  const [statusMsg, setStatusMsg] = useState<string>("");
  const [processing, setProcessing] = useState<boolean>(false);
  const [result, setResult] = useState<PdfProcessResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const processFile = async (selected: File, kb: number) => {
    const err = validatePdfFile(selected);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setFile(selected);
    setResult(null);
    setProcessing(true);
    setStatusMsg("PDF padha ja raha hai...");

    try {
      const res = await compressPdfToTargetKb(selected, kb, (msg) => setStatusMsg(msg));
      setResult(res);
    } catch (e: unknown) {
      setError(
        e instanceof Error
          ? e.message
          : "PDF compress karne me dikkat aayi. Kripya doosri file try karein."
      );
    } finally {
      setProcessing(false);
      setStatusMsg("");
    }
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    processFile(files[0], targetKb);
  };

  const savedPercent =
    file && result && file.size > 0
      ? Math.max(0, Math.round(((file.size - result.sizeBytes) / file.size) * 100))
      : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm space-y-6">
      {/* Target KB Selection */}
      <div className="space-y-3">
        <label className="block text-sm font-bold text-[#0B2D5B]">
          1. Target PDF Size Chunein (Portal Limit ke hisab se)
        </label>
        <div className="flex flex-wrap gap-2">
          {PDF_KB_PRESETS.map((kb) => (
            <button
              key={kb}
              type="button"
              onClick={() => {
                setTargetKb(kb);
                if (file && !processing) processFile(file, kb);
              }}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition-all cursor-pointer ${
                targetKb === kb
                  ? "bg-[#0B2D5B] text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {kb >= 1000 ? "1 MB tak" : `${kb} KB tak`}
            </button>
          ))}
        </div>

        <div className="max-w-xs">
          <label
            htmlFor="pdf-custom-kb"
            className="block text-xs font-bold text-slate-600 mb-1"
          >
            Ya khud Target KB likhein
          </label>
          <div className="flex gap-2">
            <input
              id="pdf-custom-kb"
              type="number"
              min={50}
              max={5000}
              value={targetKb}
              onChange={(e) => setTargetKb(Math.max(50, Number(e.target.value) || 200))}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold"
            />
            {file && !processing && (
              <button
                type="button"
                onClick={() => processFile(file, targetKb)}
                className="shrink-0 rounded-xl bg-[#0B2D5B] px-4 py-2 text-xs font-bold text-white hover:bg-[#071E3D] cursor-pointer"
              >
                Apply
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center transition-colors ${
          isDragging
            ? "border-[#EA580C] bg-orange-50"
            : "border-slate-300 bg-slate-50 hover:border-[#0B2D5B]"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B2D5B]/10 text-[#0B2D5B]">
          <FileText className="h-7 w-7" />
        </div>
        <h3 className="text-lg font-bold text-[#0B2D5B]">
          2. Apna Certificate / Document PDF Upload Karein
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          Caste, Income, Marksheet ya ID PDF chunein — sab kuch aapke browser me hi hoga
        </p>
        <button
          type="button"
          disabled={processing}
          onClick={() => inputRef.current?.click()}
          className="mt-5 min-h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-base font-bold text-white shadow-sm hover:bg-[#C2410C] disabled:opacity-60 cursor-pointer"
        >
          {processing ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              {statusMsg || "Compress ho raha hai..."}
            </>
          ) : (
            <>
              <Upload className="h-5 w-5" />
              PDF File Chunein
            </>
          )}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {result && file && (
        <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" />
                PDF Tayyar ({savedPercent}% Size Kam Hua)
              </span>
              <p className="text-sm font-bold text-[#0B2D5B] truncate max-w-md">
                {file.name} ({result.pageCount} {result.pageCount === 1 ? "Page" : "Pages"})
              </p>
              <p className="text-sm text-slate-700">
                Pehle: <strong>{formatFileSize(file.size)}</strong> → Ab:{" "}
                <strong className="text-emerald-700">
                  {formatFileSize(result.sizeBytes)}
                </strong>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() =>
                  triggerBlobDownload(
                    result.blob,
                    `formmitra-compressed-${file.name.replace(/\.pdf$/i, "")}.pdf`
                  )
                }
                className="min-h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-base font-extrabold text-white shadow-md hover:bg-[#C2410C] cursor-pointer"
              >
                <Download className="h-5 w-5" />
                Download PDF ({formatFileSize(result.sizeBytes)})
              </button>
              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setResult(null);
                  setError(null);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

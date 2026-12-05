"use client";

import { useEffect, useState } from "react";
import { Download, RefreshCw, CheckCircle2, AlertTriangle } from "lucide-react";
import {
  compressCanvasToTargetKb,
  createRotatedCanvas,
  formatFileSize,
  loadImageFromFile,
  validateImageFile,
  type ProcessedImageResult,
} from "@/lib/imageProcessor";
import { triggerBlobDownload } from "@/lib/download";
import { ImageDropzone } from "@/components/ImageDropzone";

const QUICK_KB_TARGETS = [20, 30, 50, 100, 200, 500];

export function ImageCompressorTool() {
  const [targetKb, setTargetKb] = useState<number>(50);
  const [format, setFormat] = useState<"image/jpeg" | "image/webp">("image/jpeg");
  const [file, setFile] = useState<File | null>(null);
  const [loadedImg, setLoadedImg] = useState<HTMLImageElement | null>(null);
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);

  const handleFileSelected = async (selected: File) => {
    const errMsg = validateImageFile(selected);
    if (errMsg) {
      setError(errMsg);
      return;
    }
    setError(null);
    try {
      const img = await loadImageFromFile(selected);
      setFile(selected);
      setLoadedImg(img);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Image load nahi ho payi.");
    }
  };

  useEffect(() => {
    if (!loadedImg) return;
    let cancelled = false;

    const timer = setTimeout(async () => {
      if (cancelled) return;
      setProcessing(true);
      try {
        const canvas = createRotatedCanvas(loadedImg, 0);
        const res = await compressCanvasToTargetKb(canvas, {
          targetKb,
          maxKb: targetKb,
          mimeType: format,
          allowDownscaleIfNeeded: true,
        });
        if (!cancelled) {
          setResult(res);
        }
      } catch (e: unknown) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Compress karne me dikkat aayi.");
        }
      } finally {
        if (!cancelled) setProcessing(false);
      }
    }, 100);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [loadedImg, targetKb, format]);

  const handleDownload = () => {
    if (!result) return;
    const ext = format === "image/webp" ? "webp" : "jpg";
    triggerBlobDownload(result.blob, `formmitra-${targetKb}kb.${ext}`);
  };

  const sizeSavedPercent =
    file && result && file.size > 0
      ? Math.max(0, Math.round(((file.size - result.sizeBytes) / file.size) * 100))
      : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm space-y-6">
      {/* Target KB Controls */}
      <div className="space-y-3">
        <label className="block text-sm font-bold text-[#0B2D5B]">
          1. Target Size Chunein (Kitne KB tak chhota karna hai?)
        </label>
        <div className="flex flex-wrap gap-2">
          {QUICK_KB_TARGETS.map((kb) => (
            <button
              key={kb}
              type="button"
              onClick={() => setTargetKb(kb)}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition-all cursor-pointer ${
                targetKb === kb
                  ? "bg-[#0B2D5B] text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              Sirf {kb} KB tak
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div>
            <label
              htmlFor="custom-target-kb"
              className="block text-xs font-bold text-slate-600 mb-1"
            >
              Ya khud Target KB likhein (5 - 2000 KB)
            </label>
            <input
              id="custom-target-kb"
              type="number"
              min={5}
              max={2000}
              value={targetKb}
              onChange={(e) =>
                setTargetKb(Math.max(5, Math.min(2000, Number(e.target.value) || 50)))
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-900"
            />
          </div>
          <div>
            <label
              htmlFor="output-format"
              className="block text-xs font-bold text-slate-600 mb-1"
            >
              Output Format
            </label>
            <select
              id="output-format"
              value={format}
              onChange={(e) =>
                setFormat(e.target.value as "image/jpeg" | "image/webp")
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-900"
            >
              <option value="image/jpeg">JPG / JPEG (Sarkari Form ke liye Best)</option>
              <option value="image/webp">WebP (Smallest Size)</option>
            </select>
          </div>
        </div>
      </div>

      {!loadedImg ? (
        <ImageDropzone
          onFileSelected={handleFileSelected}
          title="2. Photo ya Document Image Upload Karein"
          subtitle="Thumb impression, declaration, marksheet ya kisi bhi photo ko exact KB me layein"
          error={error}
        />
      ) : (
        result && (
          <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="flex items-center gap-4">
                <div className="shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={result.dataUrl}
                    alt="Compressed preview"
                    className="h-32 w-auto object-contain"
                  />
                </div>
                <div className="space-y-1.5 text-sm">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {processing ? "Compress ho raha hai..." : `${sizeSavedPercent}% Size Kam Hua`}
                  </span>
                  <p className="font-bold text-[#0B2D5B]">
                    Naya Size: <span className="text-emerald-700">{formatFileSize(result.sizeBytes)}</span>
                  </p>
                  <p className="text-xs text-slate-600">
                    Pehle tha: {file ? formatFileSize(file.size) : "-"}
                  </p>
                  <p className="text-xs text-slate-600">
                    Pixels: {result.width} × {result.height} px
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                {result.sizeBytes > targetKb * 1024 && (
                  <p className="flex items-start gap-1.5 rounded-lg bg-amber-50 border border-amber-200 p-2 text-xs text-amber-800">
                    <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                    File thodi badi hai — Target KB badha kar ya crop karke try karein.
                  </p>
                )}
                <button
                  type="button"
                  onClick={handleDownload}
                  className="min-h-13 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3.5 text-base font-extrabold text-white shadow-md hover:bg-[#C2410C] cursor-pointer"
                >
                  <Download className="h-5 w-5" />
                  Download Karein ({formatFileSize(result.sizeBytes)})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    setLoadedImg(null);
                    setResult(null);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Doosri Image Upload Karein
                </button>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import Link from "next/link";
import { Download, RefreshCw, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { EXAM_PRESETS, getExamById } from "@/lib/presets";
import {
  applyWhiteBackgroundCleanup,
  compressCanvasToTargetKb,
  createRotatedCanvas,
  drawCroppedToCanvas,
  formatFileSize,
  loadImageFromFile,
  validateImageFile,
  type CropRect,
  type ProcessedImageResult,
} from "@/lib/imageProcessor";
import { triggerBlobDownload } from "@/lib/download";
import { ImageDropzone } from "@/components/ImageDropzone";
import { CropBoxEditor } from "@/components/CropBoxEditor";

interface SignatureResizerToolProps {
  defaultExamId?: string;
}

export function SignatureResizerTool({
  defaultExamId = "ssc-cgl-chsl",
}: SignatureResizerToolProps) {
  const [selectedExamId, setSelectedExamId] = useState<string>(defaultExamId);
  const [cleanWhiteBg, setCleanWhiteBg] = useState<boolean>(true);
  const [threshold, setThreshold] = useState<number>(175);

  const [file, setFile] = useState<File | null>(null);
  const [loadedImg, setLoadedImg] = useState<HTMLImageElement | null>(null);
  const [rotation, setRotation] = useState<number>(0);
  const [crop, setCrop] = useState<CropRect>({ x: 0.05, y: 0.15, width: 0.9, height: 0.7 });
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState<boolean>(false);

  const activePreset = useMemo(
    () => getExamById(selectedExamId) ?? EXAM_PRESETS[0],
    [selectedExamId]
  );

  const rotatedCanvas = useMemo(() => {
    if (!loadedImg) return null;
    return createRotatedCanvas(loadedImg, rotation);
  }, [loadedImg, rotation]);

  const computeSigCrop = useCallback((canvas: HTMLCanvasElement, w: number, h: number): CropRect => {
    const targetAspect = w / h;
    const imgAspect = canvas.width / canvas.height;
    let cw = 0.88;
    let ch = (cw * imgAspect) / targetAspect;
    if (ch > 0.88) {
      ch = 0.88;
      cw = (ch * targetAspect) / imgAspect;
    }
    return {
      x: Math.max(0, (1 - cw) / 2),
      y: Math.max(0, (1 - ch) / 2),
      width: Math.min(1, cw),
      height: Math.min(1, ch),
    };
  }, []);

  const handleFileSelected = async (selected: File) => {
    const errMsg = validateImageFile(selected);
    if (errMsg) {
      setError(errMsg);
      return;
    }
    setError(null);
    setDownloaded(false);
    try {
      const img = await loadImageFromFile(selected);
      setFile(selected);
      setLoadedImg(img);
      setRotation(0);
      const rc = createRotatedCanvas(img, 0);
      setCrop(
        computeSigCrop(rc, activePreset.signature.widthPx, activePreset.signature.heightPx)
      );
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Signature photo load nahi ho payi.");
    }
  };

  useEffect(() => {
    if (!rotatedCanvas) return;
    let cancelled = false;

    const timer = setTimeout(async () => {
      try {
        const cropped = drawCroppedToCanvas(
          rotatedCanvas,
          crop,
          activePreset.signature.widthPx,
          activePreset.signature.heightPx
        );
        if (cleanWhiteBg) {
          applyWhiteBackgroundCleanup(cropped, threshold, 1.4);
        }
        const res = await compressCanvasToTargetKb(cropped, {
          targetKb: activePreset.signature.targetKb,
          minKb: activePreset.signature.minKb,
          maxKb: activePreset.signature.maxKb,
          mimeType: "image/jpeg",
        });
        if (!cancelled) {
          setResult(res);
          setError(null);
        }
      } catch (e: unknown) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Signature process karne me error.");
        }
      }
    }, 100);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [rotatedCanvas, crop, activePreset, cleanWhiteBg, threshold]);

  const handleDownload = () => {
    if (!result) return;
    triggerBlobDownload(result.blob, `formmitra-${activePreset.id}-signature.jpg`);
    setDownloaded(true);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm space-y-6">
      {/* Exam Preset + White Cleanup Toggle */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label
            htmlFor="sig-exam-select"
            className="block text-sm font-bold text-[#0B2D5B]"
          >
            1. Exam Chunein (Signature Preset)
          </label>
          <select
            id="sig-exam-select"
            value={selectedExamId}
            onChange={(e) => setSelectedExamId(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 focus:border-[#0B2D5B] focus:outline-none"
          >
            {EXAM_PRESETS.map((exam) => (
              <option key={exam.id} value={exam.id}>
                {exam.name} — {exam.signature.minKb}–{exam.signature.maxKb} KB ({exam.signature.widthPx}×{exam.signature.heightPx} px)
              </option>
            ))}
          </select>
          <p className="text-xs text-slate-600">{activePreset.signature.notes}</p>
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B2D5B]">
              <Sparkles className="h-4 w-4 text-[#EA580C]" />
              Safed Background Cleanup
            </span>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={cleanWhiteBg}
                onChange={(e) => setCleanWhiteBg(e.target.checked)}
                className="h-5 w-5 accent-[#EA580C] rounded"
              />
              <span className="text-xs font-bold text-slate-700">
                {cleanWhiteBg ? "ON" : "OFF"}
              </span>
            </label>
          </div>
          {cleanWhiteBg && (
            <div>
              <div className="flex justify-between text-xs text-slate-600 mb-1">
                <span>Paper Safedi Level</span>
                <span className="font-bold">{threshold}</span>
              </div>
              <input
                type="range"
                min={120}
                max={225}
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="w-full accent-[#EA580C]"
              />
            </div>
          )}
        </div>
      </div>

      {!rotatedCanvas ? (
        <ImageDropzone
          onFileSelected={handleFileSelected}
          title="2. Signature ki Photo Upload Karein"
          subtitle="Safed kagaz par black/blue pen se signature karke photo khinchein"
          error={error}
        />
      ) : (
        <div className="space-y-6">
          <CropBoxEditor
            sourceCanvas={rotatedCanvas}
            crop={crop}
            aspectRatio={activePreset.signature.widthPx / activePreset.signature.heightPx}
            onChangeCrop={setCrop}
            onRotate={(delta) => setRotation(((rotation + delta) % 360 + 360) % 360)}
          />

          {result && (
            <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Signature Preview (Safed Background)
                  </span>
                  <div className="rounded-xl border border-slate-300 bg-white p-3 inline-block shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={result.dataUrl}
                      alt="Cleaned signature preview"
                      className="max-h-24 w-auto object-contain"
                    />
                  </div>
                  <p className="text-sm font-bold text-[#0B2D5B]">
                    Final Size: <span className="text-emerald-700">{formatFileSize(result.sizeBytes)}</span>
                    <span className="ml-2 text-xs font-normal text-slate-600">
                      (Pehle: {file ? formatFileSize(file.size) : "-"})
                    </span>
                  </p>
                </div>

                <div className="flex flex-col gap-2.5">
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
                      setDownloaded(false);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Doosra Signature Upload Karein
                  </button>
                </div>
              </div>

              {downloaded && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white border border-emerald-200 px-4 py-3 text-sm">
                  <span className="font-semibold text-emerald-800">
                    Signature save ho gaya! Photo bhi resize karni hai?
                  </span>
                  <Link
                    href="/photo-resizer"
                    className="inline-flex items-center gap-1 font-bold text-[#EA580C] hover:underline"
                  >
                    Photo Resizer Kholein <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

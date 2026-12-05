"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import Link from "next/link";
import { Download, RefreshCw, CheckCircle2, SlidersHorizontal, ArrowRight } from "lucide-react";
import { EXAM_PRESETS, getExamById } from "@/lib/presets";
import {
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

interface PhotoResizerToolProps {
  defaultExamId?: string;
}

export function PhotoResizerTool({ defaultExamId = "rrb-ntpc" }: PhotoResizerToolProps) {
  const [selectedExamId, setSelectedExamId] = useState<string>(defaultExamId);
  const [customWidth, setCustomWidth] = useState<number>(413);
  const [customHeight, setCustomHeight] = useState<number>(531);
  const [customTargetKb, setCustomTargetKb] = useState<number>(35);

  const [file, setFile] = useState<File | null>(null);
  const [loadedImg, setLoadedImg] = useState<HTMLImageElement | null>(null);
  const [rotation, setRotation] = useState<number>(0);
  const [crop, setCrop] = useState<CropRect>({ x: 0.08, y: 0.04, width: 0.84, height: 0.92 });
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState<boolean>(false);

  const activePreset = useMemo(() => {
    if (selectedExamId === "custom") return null;
    return getExamById(selectedExamId) ?? EXAM_PRESETS[0];
  }, [selectedExamId]);

  const targetWidth = activePreset ? activePreset.photo.widthPx : customWidth;
  const targetHeight = activePreset ? activePreset.photo.heightPx : customHeight;
  const targetKb = activePreset ? activePreset.photo.targetKb : customTargetKb;
  const minKb = activePreset ? activePreset.photo.minKb : Math.max(5, customTargetKb - 10);
  const maxKb = activePreset ? activePreset.photo.maxKb : customTargetKb;

  const rotatedCanvas = useMemo(() => {
    if (!loadedImg) return null;
    return createRotatedCanvas(loadedImg, rotation);
  }, [loadedImg, rotation]);

  const computeCenteredCrop = useCallback(
    (canvas: HTMLCanvasElement, w: number, h: number): CropRect => {
      const targetAspect = w / h;
      const imgAspect = canvas.width / canvas.height;
      let cw = 0.84;
      let ch = (cw * imgAspect) / targetAspect;
      if (ch > 0.92) {
        ch = 0.92;
        cw = (ch * targetAspect) / imgAspect;
      }
      return {
        x: Math.max(0, (1 - cw) / 2),
        y: Math.max(0, (1 - ch) / 2),
        width: Math.min(1, cw),
        height: Math.min(1, ch),
      };
    },
    []
  );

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
      setCrop(computeCenteredCrop(rc, targetWidth, targetHeight));
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Photo load karne me error.");
    }
  };

  useEffect(() => {
    if (!rotatedCanvas) return;
    let cancelled = false;

    const timer = setTimeout(async () => {
      if (cancelled) return;
      setProcessing(true);
      try {
        const cropped = drawCroppedToCanvas(rotatedCanvas, crop, targetWidth, targetHeight);
        const res = await compressCanvasToTargetKb(cropped, {
          targetKb,
          minKb,
          maxKb,
          mimeType: "image/jpeg",
          allowDownscaleIfNeeded: false,
        });
        if (!cancelled) {
          setResult(res);
          setError(null);
        }
      } catch (e: unknown) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Photo resize karne me dikkat aayi.");
        }
      } finally {
        if (!cancelled) setProcessing(false);
      }
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [rotatedCanvas, crop, targetWidth, targetHeight, targetKb, minKb, maxKb]);

  const handleExamChange = (examId: string) => {
    setSelectedExamId(examId);
    setDownloaded(false);
    if (examId !== "custom") {
      const ex = getExamById(examId);
      if (ex && rotatedCanvas) {
        setCrop(computeCenteredCrop(rotatedCanvas, ex.photo.widthPx, ex.photo.heightPx));
      }
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const prefix = activePreset ? activePreset.id : "custom";
    triggerBlobDownload(result.blob, `formmitra-${prefix}-photo.jpg`);
    setDownloaded(true);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm space-y-6">
      {/* Exam Preset Selector */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="photo-exam-select"
            className="text-sm font-bold text-[#0B2D5B] flex items-center gap-1.5"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#EA580C]" />
            1. Apna Exam Chunein (Preset Auto-Set Hoga)
          </label>
          {activePreset && (
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#0B2D5B] border border-blue-200">
              {activePreset.photo.widthCm} × {activePreset.photo.heightCm} cm •{" "}
              {activePreset.photo.minKb}–{activePreset.photo.maxKb} KB
            </span>
          )}
        </div>

        {/* Quick Exam Chips */}
        <div className="flex flex-wrap gap-2">
          {EXAM_PRESETS.map((exam) => {
            const active = selectedExamId === exam.id;
            return (
              <button
                key={exam.id}
                type="button"
                onClick={() => handleExamChange(exam.id)}
                className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-[#0B2D5B] text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {exam.name}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleExamChange("custom")}
            className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              selectedExamId === "custom"
                ? "bg-[#EA580C] text-white shadow-sm"
                : "bg-orange-50 text-[#C2410C] border border-orange-200 hover:bg-orange-100"
            }`}
          >
            Custom Size
          </button>
        </div>

        <select
          id="photo-exam-select"
          value={selectedExamId}
          onChange={(e) => handleExamChange(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 focus:border-[#0B2D5B] focus:outline-none"
        >
          {EXAM_PRESETS.map((exam) => (
            <option key={exam.id} value={exam.id}>
              {exam.fullName} — {exam.photo.widthPx}×{exam.photo.heightPx} px ({exam.photo.minKb}–{exam.photo.maxKb} KB)
            </option>
          ))}
          <option value="custom">Custom Size (Khud ke Pixel & KB set karein)</option>
        </select>

        {selectedExamId === "custom" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl bg-orange-50/70 p-4 border border-orange-200">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Width (Pixels)
              </label>
              <input
                type="number"
                min={100}
                max={2000}
                value={customWidth}
                onChange={(e) => setCustomWidth(Math.max(100, Number(e.target.value) || 413))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Height (Pixels)
              </label>
              <input
                type="number"
                min={100}
                max={2000}
                value={customHeight}
                onChange={(e) => setCustomHeight(Math.max(100, Number(e.target.value) || 531))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Max Target Size (KB)
              </label>
              <input
                type="number"
                min={10}
                max={500}
                value={customTargetKb}
                onChange={(e) => setCustomTargetKb(Math.max(10, Number(e.target.value) || 35))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
              />
            </div>
          </div>
        )}
      </div>

      {/* Upload Dropzone or Live Editor */}
      {!rotatedCanvas ? (
        <ImageDropzone
          onFileSelected={handleFileSelected}
          title="2. Apni Passport Photo Upload Karein"
          subtitle="JPG, PNG ya WebP file chunein — phone camera se bhi photo le sakte hain"
          error={error}
        />
      ) : (
        <div className="space-y-6">
          <CropBoxEditor
            sourceCanvas={rotatedCanvas}
            crop={crop}
            aspectRatio={targetWidth / targetHeight}
            onChangeCrop={setCrop}
            onRotate={(delta) => {
              const nextRot = ((rotation + delta) % 360 + 360) % 360;
              setRotation(nextRot);
              if (loadedImg) {
                const rc = createRotatedCanvas(loadedImg, nextRot);
                setCrop(computeCenteredCrop(rc, targetWidth, targetHeight));
              }
            }}
          />

          {/* Before / After Preview & Download */}
          {result && (
            <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="flex items-center gap-4">
                  <div className="shrink-0 overflow-hidden rounded-xl border-2 border-white bg-white shadow-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={result.dataUrl}
                      alt="Resized photo preview"
                      className="h-32 w-auto object-contain"
                    />
                  </div>
                  <div className="space-y-1.5 text-sm">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {processing ? "Tayyar ho raha hai..." : "Download ke liye Tayyar"}
                    </span>
                    <p className="font-bold text-[#0B2D5B]">
                      Naya Size: <span className="text-emerald-700">{formatFileSize(result.sizeBytes)}</span>
                    </p>
                    <p className="text-xs text-slate-600">
                      Pehle tha: {file ? formatFileSize(file.size) : "-"}
                    </p>
                    <p className="text-xs text-slate-600">
                      Dimension: {result.width} × {result.height} px (JPG)
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="min-h-13 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3.5 text-base font-extrabold text-white shadow-md hover:bg-[#C2410C] active:scale-[0.99] transition-all cursor-pointer"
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
                    Doosri Photo Badlein
                  </button>
                </div>
              </div>

              {downloaded && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white border border-emerald-200 px-4 py-3 text-sm">
                  <span className="font-semibold text-emerald-800">
                    Photo download ho gayi! Ab apna Signature bhi resize karein?
                  </span>
                  <Link
                    href="/signature-resizer"
                    className="inline-flex items-center gap-1 font-bold text-[#EA580C] hover:underline"
                  >
                    Signature Resizer Kholein <ArrowRight className="h-4 w-4" />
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

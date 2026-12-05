"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { Download, RefreshCw, CheckCircle2, Calendar, User } from "lucide-react";
import { EXAM_PRESETS, getExamById } from "@/lib/presets";
import {
  compressCanvasToTargetKb,
  createRotatedCanvas,
  drawCroppedToCanvas,
  drawNameDateStrip,
  formatFileSize,
  loadImageFromFile,
  validateImageFile,
  type CropRect,
  type ProcessedImageResult,
} from "@/lib/imageProcessor";
import { triggerBlobDownload } from "@/lib/download";
import { ImageDropzone } from "@/components/ImageDropzone";
import { CropBoxEditor } from "@/components/CropBoxEditor";

function formatDateDisplay(isoDate: string, sep: "/" | "-"): string {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}${sep}${parts[1]}${sep}${parts[0]}`;
}

export function NameDatePhotoTool() {
  const [selectedExamId, setSelectedExamId] = useState<string>("ssc-cgl-chsl");
  const [candidateName, setCandidateName] = useState<string>("SUNIL KUMAR");
  const [photoDate, setPhotoDate] = useState<string>("2026-12-05");
  const [dateSep, setDateSep] = useState<"/" | "-">("/");

  const [loadedImg, setLoadedImg] = useState<HTMLImageElement | null>(null);
  const [rotation, setRotation] = useState<number>(0);
  const [crop, setCrop] = useState<CropRect>({ x: 0.08, y: 0.04, width: 0.84, height: 0.92 });
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const activePreset = useMemo(
    () => getExamById(selectedExamId) ?? EXAM_PRESETS[0],
    [selectedExamId]
  );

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
    try {
      const img = await loadImageFromFile(selected);
      setLoadedImg(img);
      setRotation(0);
      const rc = createRotatedCanvas(img, 0);
      setCrop(
        computeCenteredCrop(rc, activePreset.photo.widthPx, activePreset.photo.heightPx)
      );
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Photo load nahi ho payi.");
    }
  };

  useEffect(() => {
    if (!rotatedCanvas) return;
    let cancelled = false;

    const timer = setTimeout(async () => {
      try {
        const outCanvas = drawCroppedToCanvas(
          rotatedCanvas,
          crop,
          activePreset.photo.widthPx,
          activePreset.photo.heightPx
        );
        drawNameDateStrip(
          outCanvas,
          candidateName,
          formatDateDisplay(photoDate, dateSep)
        );
        const res = await compressCanvasToTargetKb(outCanvas, {
          targetKb: activePreset.photo.targetKb,
          minKb: activePreset.photo.minKb,
          maxKb: activePreset.photo.maxKb,
          mimeType: "image/jpeg",
        });
        if (!cancelled) {
          setResult(res);
          setError(null);
        }
      } catch (e: unknown) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Photo process karne me error.");
        }
      }
    }, 100);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [rotatedCanvas, crop, activePreset, candidateName, photoDate, dateSep]);

  const handleDownload = () => {
    if (!result) return;
    triggerBlobDownload(result.blob, `formmitra-name-date-${activePreset.id}.jpg`);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm space-y-6">
      {/* Name, Date & Preset Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="nd-name"
            className="flex items-center gap-1.5 text-xs font-bold text-[#0B2D5B] mb-1.5"
          >
            <User className="h-3.5 w-3.5 text-[#EA580C]" />
            Candidate ka Naam (Photo par likhne ke liye)
          </label>
          <input
            id="nd-name"
            type="text"
            placeholder="Jaise: SUNIL KUMAR"
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-bold uppercase text-slate-900 focus:border-[#0B2D5B] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="nd-date"
            className="flex items-center gap-1.5 text-xs font-bold text-[#0B2D5B] mb-1.5"
          >
            <Calendar className="h-3.5 w-3.5 text-[#EA580C]" />
            Photo ki Date (DOP)
          </label>
          <div className="flex gap-2">
            <input
              id="nd-date"
              type="date"
              value={photoDate}
              onChange={(e) => setPhotoDate(e.target.value)}
              className="flex-1 rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold text-slate-900"
            />
            <select
              aria-label="Date format"
              value={dateSep}
              onChange={(e) => setDateSep(e.target.value as "/" | "-")}
              className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold"
            >
              <option value="/">DD/MM/YYYY</option>
              <option value="-">DD-MM-YYYY</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="nd-exam"
            className="block text-xs font-bold text-[#0B2D5B] mb-1.5"
          >
            Exam Preset Size
          </label>
          <select
            id="nd-exam"
            value={selectedExamId}
            onChange={(e) => setSelectedExamId(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900"
          >
            {EXAM_PRESETS.map((exam) => (
              <option key={exam.id} value={exam.id}>
                {exam.name} ({exam.photo.minKb}–{exam.photo.maxKb} KB)
              </option>
            ))}
          </select>
        </div>
      </div>

      {!rotatedCanvas ? (
        <ImageDropzone
          onFileSelected={handleFileSelected}
          title="Passport Photo Upload Karein"
          subtitle="Tool photo ke neeche safed patti jod kar Naam aur Date khud likh dega"
          error={error}
        />
      ) : (
        <div className="space-y-6">
          <CropBoxEditor
            sourceCanvas={rotatedCanvas}
            crop={crop}
            aspectRatio={activePreset.photo.widthPx / activePreset.photo.heightPx}
            onChangeCrop={setCrop}
            onRotate={(delta) => setRotation(((rotation + delta) % 360 + 360) % 360)}
          />

          {result && (
            <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 p-4 sm:p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="flex items-center gap-4">
                  <div className="shrink-0 overflow-hidden rounded-xl border-2 border-white bg-white shadow-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={result.dataUrl}
                      alt="Photo with Name and Date"
                      className="h-40 w-auto object-contain"
                    />
                  </div>
                  <div className="space-y-1.5 text-sm">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Name & Date Ready
                    </span>
                    <p className="font-bold text-[#0B2D5B]">
                      Final Size:{" "}
                      <span className="text-emerald-700">
                        {formatFileSize(result.sizeBytes)}
                      </span>
                    </p>
                    <p className="text-xs text-slate-600">
                      {result.width} × {result.height} px • JPG
                    </p>
                  </div>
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
                      setLoadedImg(null);
                      setResult(null);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Doosri Photo Upload Karein
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

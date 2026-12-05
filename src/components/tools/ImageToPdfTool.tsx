"use client";

import { useRef, useState } from "react";
import {
  Upload,
  Camera,
  ArrowUp,
  ArrowDown,
  RotateCw,
  Trash2,
  Download,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FilePlus2,
} from "lucide-react";
import {
  createPdfFromImages,
  type ImagePdfItem,
  type PdfProcessResult,
} from "@/lib/pdfProcessor";
import { formatFileSize, validateImageFile } from "@/lib/imageProcessor";
import { triggerBlobDownload } from "@/lib/download";

export function ImageToPdfTool() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const [items, setItems] = useState<ImagePdfItem[]>([]);
  const [pageSize, setPageSize] = useState<"a4" | "fit">("a4");
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
  const [qualityPreset, setQualityPreset] = useState<"compact" | "balanced" | "high">("balanced");
  const [building, setBuilding] = useState<boolean>(false);
  const [result, setResult] = useState<PdfProcessResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const addFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError(null);
    setResult(null);

    const nextItems: ImagePdfItem[] = [];
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      const err = validateImageFile(file);
      if (err) {
        setError(`${file.name}: ${err}`);
        continue;
      }
      nextItems.push({
        id: `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        rotation: 0,
      });
    }
    if (nextItems.length > 0) {
      setItems((prev) => [...prev, ...nextItems]);
    }
  };

  const moveItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    setResult(null);
    setItems((prev) => {
      const copy = [...prev];
      const [removed] = copy.splice(index, 1);
      copy.splice(target, 0, removed);
      return copy;
    });
  };

  const rotateItem = (index: number) => {
    setResult(null);
    setItems((prev) =>
      prev.map((it, idx) =>
        idx === index ? { ...it, rotation: (it.rotation + 90) % 360 } : it
      )
    );
  };

  const removeItem = (index: number) => {
    setResult(null);
    setItems((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, idx) => idx !== index);
    });
  };

  const handleBuildPdf = async () => {
    if (items.length === 0) {
      setError("Kripya kam se kam 1 photo upload karein.");
      return;
    }
    setError(null);
    setBuilding(true);
    try {
      const presetMap = {
        compact: { jpegQuality: 0.45, maxEdgePx: 1100 },
        balanced: { jpegQuality: 0.68, maxEdgePx: 1500 },
        high: { jpegQuality: 0.85, maxEdgePx: 2200 },
      };
      const cfg = presetMap[qualityPreset];
      const res = await createPdfFromImages(items, {
        pageSize,
        orientation,
        jpegQuality: cfg.jpegQuality,
        maxEdgePx: cfg.maxEdgePx,
      });
      setResult(res);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "PDF banane me dikkat aayi.");
    } finally {
      setBuilding(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm space-y-6">
      {/* Hidden File Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          addFiles(e.target.files);
          e.target.value = "";
        }}
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => {
          addFiles(e.target.files);
          e.target.value = "";
        }}
      />

      {/* Upload Header */}
      <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B2D5B]/10 text-[#0B2D5B]">
          <FilePlus2 className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#0B2D5B]">
            1 ya Zyada Document Photos Select Karein
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            Marksheet, Aadhaar Front & Back, Caste certificate — sab ek PDF me jud jayenge
          </p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-base font-bold text-white shadow-sm hover:bg-[#C2410C] cursor-pointer"
          >
            <Upload className="h-5 w-5" />
            {items.length > 0 ? "Aur Photos Jodein" : "Photos Upload Karein"}
          </button>
          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="min-h-12 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#0B2D5B] bg-white px-5 py-3 text-sm font-bold text-[#0B2D5B] hover:bg-slate-100 cursor-pointer"
          >
            <Camera className="h-5 w-5" />
            Camera se Photo Lein
          </button>
        </div>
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

      {/* Selected Pages Grid */}
      {items.length > 0 && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-[#0B2D5B]">
              Selected Pages ({items.length}) — Order set karein
            </h4>
            <button
              type="button"
              onClick={() => {
                items.forEach((it) => URL.revokeObjectURL(it.previewUrl));
                setItems([]);
                setResult(null);
              }}
              className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
            >
              Sab Hatayein
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 flex flex-col justify-between gap-2"
              >
                <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-lg bg-white border border-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.previewUrl}
                    alt={`Page ${idx + 1}`}
                    style={{ transform: `rotate(${item.rotation}deg)` }}
                    className="max-h-32 w-auto object-contain transition-transform"
                  />
                  <span className="absolute left-1.5 top-1.5 rounded bg-[#0B2D5B] px-1.5 py-0.5 text-[10px] font-bold text-white">
                    Page {idx + 1}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-1">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      aria-label="Page upar karein"
                      disabled={idx === 0}
                      onClick={() => moveItem(idx, -1)}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Page neeche karein"
                      disabled={idx === items.length - 1}
                      onClick={() => moveItem(idx, 1)}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Rotate"
                      onClick={() => rotateItem(idx)}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 cursor-pointer"
                    >
                      <RotateCw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    aria-label="Remove"
                    onClick={() => removeItem(idx)}
                    className="rounded-lg border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* PDF Options */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl bg-slate-50 p-4 border border-slate-200">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Page Size
              </label>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(e.target.value as "a4" | "fit");
                  setResult(null);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
              >
                <option value="a4">A4 Standard Page</option>
                <option value="fit">Fit to Photo Size</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Orientation
              </label>
              <select
                value={orientation}
                disabled={pageSize === "fit"}
                onChange={(e) => {
                  setOrientation(e.target.value as "portrait" | "landscape");
                  setResult(null);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold disabled:opacity-50"
              >
                <option value="portrait">Portrait (Khada)</option>
                <option value="landscape">Landscape (Aada)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                PDF Size / Quality
              </label>
              <select
                value={qualityPreset}
                onChange={(e) => {
                  setQualityPreset(e.target.value as "compact" | "balanced" | "high");
                  setResult(null);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
              >
                <option value="compact">Compact (Chhoti KB File)</option>
                <option value="balanced">Balanced (Sarkari Form Best)</option>
                <option value="high">High Clarity</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            disabled={building}
            onClick={handleBuildPdf}
            className="min-h-13 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B2D5B] px-6 py-3.5 text-base font-extrabold text-white shadow-sm hover:bg-[#071E3D] disabled:opacity-60 cursor-pointer"
          >
            {building ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                PDF Ban Raha Hai...
              </>
            ) : (
              `PDF Banayein (${items.length} ${items.length === 1 ? "Page" : "Pages"})`
            )}
          </button>

          {result && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 p-4 sm:p-5">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  PDF Tayyar Hai
                </span>
                <p className="text-sm font-bold text-[#0B2D5B]">
                  {result.pageCount} Pages • File Size:{" "}
                  <span className="text-emerald-700">
                    {formatFileSize(result.sizeBytes)}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  triggerBlobDownload(result.blob, "formmitra-documents.pdf")
                }
                className="min-h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-base font-extrabold text-white shadow-md hover:bg-[#C2410C] cursor-pointer"
              >
                <Download className="h-5 w-5" />
                PDF Download Karein
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

"use client";

import { useMemo, useRef } from "react";
import { RotateCcw, RotateCw, Maximize2 } from "lucide-react";
import type { CropRect } from "@/lib/imageProcessor";

interface CropBoxEditorProps {
  sourceCanvas: HTMLCanvasElement;
  crop: CropRect;
  aspectRatio?: number | null; // targetWidth / targetHeight when locked
  onChangeCrop: (next: CropRect) => void;
  onRotate: (deltaDeg: number) => void;
}

export function CropBoxEditor({
  sourceCanvas,
  crop,
  aspectRatio,
  onChangeCrop,
  onRotate,
}: CropBoxEditorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const previewSrc = useMemo(
    () => sourceCanvas.toDataURL("image/jpeg", 0.85),
    [sourceCanvas]
  );
  const dragState = useRef<{
    mode: "move" | "resize";
    startX: number;
    startY: number;
    startCrop: CropRect;
  } | null>(null);

  const handlePointerDown = (
    e: React.PointerEvent,
    mode: "move" | "resize"
  ) => {
    e.preventDefault();
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragState.current = {
      mode,
      startX: e.clientX,
      startY: e.clientY,
      startCrop: { ...crop },
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const ds = dragState.current;
    const container = containerRef.current;
    if (!ds || !container) return;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dx = (e.clientX - ds.startX) / rect.width;
    const dy = (e.clientY - ds.startY) / rect.height;

    if (ds.mode === "move") {
      const nx = Math.max(0, Math.min(1 - ds.startCrop.width, ds.startCrop.x + dx));
      const ny = Math.max(0, Math.min(1 - ds.startCrop.height, ds.startCrop.y + dy));
      onChangeCrop({ ...ds.startCrop, x: nx, y: ny });
    } else {
      // Resize from bottom-right corner
      let nw = Math.max(0.15, Math.min(1 - ds.startCrop.x, ds.startCrop.width + dx));
      let nh = Math.max(0.15, Math.min(1 - ds.startCrop.y, ds.startCrop.height + dy));

      if (aspectRatio && rect.width > 0 && rect.height > 0) {
        // Keep crop matching target pixel aspect ratio relative to image pixels
        const imgAspect = sourceCanvas.width / sourceCanvas.height;
        nh = (nw * imgAspect) / aspectRatio;
        if (ds.startCrop.y + nh > 1) {
          nh = 1 - ds.startCrop.y;
          nw = (nh * aspectRatio) / imgAspect;
        }
      }

      onChangeCrop({
        ...ds.startCrop,
        width: Math.max(0.12, nw),
        height: Math.max(0.12, nh),
      });
    }
  };

  const handlePointerUp = () => {
    dragState.current = null;
  };

  const resetFullCrop = () => {
    if (!aspectRatio) {
      onChangeCrop({ x: 0.02, y: 0.02, width: 0.96, height: 0.96 });
      return;
    }
    const imgAspect = sourceCanvas.width / sourceCanvas.height;
    let w = 0.85;
    let h = (w * imgAspect) / aspectRatio;
    if (h > 0.92) {
      h = 0.92;
      w = (h * aspectRatio) / imgAspect;
    }
    onChangeCrop({
      x: Math.max(0, (1 - w) / 2),
      y: Math.max(0, (1 - h) / 2),
      width: Math.min(1, w),
      height: Math.min(1, h),
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Crop & Rotate (Box ko ungli se khiskayein)
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onRotate(-90)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Left 90°
          </button>
          <button
            type="button"
            onClick={() => onRotate(90)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCw className="h-3.5 w-3.5" /> Right 90°
          </button>
          <button
            type="button"
            onClick={resetFullCrop}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#0B2D5B] hover:bg-slate-50 cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" /> Auto Fit
          </button>
        </div>
      </div>

      <div className="flex justify-center rounded-xl bg-slate-900/5 border border-slate-200 p-3">
        <div
          ref={containerRef}
          className="relative inline-block max-h-80 select-none overflow-hidden rounded-lg shadow-sm"
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {previewSrc && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewSrc}
              alt="Crop preview"
              draggable={false}
              className="block max-h-80 w-auto object-contain opacity-45"
            />
          )}

          {/* Active bright crop window */}
          <div
            onPointerDown={(e) => handlePointerDown(e, "move")}
            style={{
              left: `${crop.x * 100}%`,
              top: `${crop.y * 100}%`,
              width: `${crop.width * 100}%`,
              height: `${crop.height * 100}%`,
            }}
            className="absolute cursor-move border-2 border-[#EA580C] bg-white/10 shadow-[0_0_0_9999px_rgba(15,23,42,0.35)] touch-none"
          >
            {/* Corner resize handle */}
            <div
              onPointerDown={(e) => handlePointerDown(e, "resize")}
              title="Size badlein"
              className="absolute -bottom-2.5 -right-2.5 h-6 w-6 cursor-nwse-resize rounded-full border-2 border-white bg-[#EA580C] shadow-md touch-none"
            />
            <span className="pointer-events-none absolute left-1.5 top-1 rounded bg-[#0B2D5B]/80 px-1.5 py-0.5 text-[10px] font-bold text-white">
              Crop Area
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

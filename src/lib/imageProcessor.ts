export interface CropRect {
  /** Normalized 0..1 coordinates relative to rotated source image */
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ProcessedImageResult {
  blob: Blob;
  dataUrl: string;
  width: number;
  height: number;
  sizeBytes: number;
  qualityUsed: number;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function validateImageFile(file: File): string | null {
  const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  const extOk = /\.(jpe?g|png|webp)$/i.test(file.name);
  if (!validTypes.includes(file.type) && !extOk) {
    return "Galat file format! Kripya sirf JPG, PNG ya WebP photo upload karein.";
  }
  if (file.size > 25 * 1024 * 1024) {
    return "File bahut badi hai (25 MB se zyada). Kripya chhoti photo chunein.";
  }
  return null;
}

export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Photo kholne me dikkat aayi. Kripya doosri JPG/PNG photo chunein."));
    };
    img.src = url;
  });
}

export function createRotatedCanvas(
  img: HTMLImageElement,
  rotationDeg: number
): HTMLCanvasElement {
  const normRot = ((rotationDeg % 360) + 360) % 360;
  const swap = normRot === 90 || normRot === 270;
  const w = swap ? img.naturalHeight : img.naturalWidth;
  const h = swap ? img.naturalWidth : img.naturalHeight;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Browser Canvas support nahi mila.");

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, w, h);
  ctx.translate(w / 2, h / 2);
  ctx.rotate((normRot * Math.PI) / 180);
  ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
  return canvas;
}

export function applyWhiteBackgroundCleanup(
  canvas: HTMLCanvasElement,
  threshold = 175,
  inkBoost = 1.35
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    if (lum >= threshold) {
      data[i] = 255;
      data[i + 1] = 255;
      data[i + 2] = 255;
    } else {
      // Deepen ink strokes while keeping natural blue/black tone
      data[i] = Math.max(0, Math.round(r / inkBoost));
      data[i + 1] = Math.max(0, Math.round(g / inkBoost));
      data[i + 2] = Math.max(0, Math.round(b / inkBoost));
    }
  }
  ctx.putImageData(imgData, 0, 0);
}

export function drawCroppedToCanvas(
  sourceCanvas: HTMLCanvasElement,
  crop: CropRect,
  targetWidth: number,
  targetHeight: number
): HTMLCanvasElement {
  const out = document.createElement("canvas");
  out.width = Math.max(1, Math.round(targetWidth));
  out.height = Math.max(1, Math.round(targetHeight));
  const ctx = out.getContext("2d");
  if (!ctx) throw new Error("Canvas error");

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, out.width, out.height);

  const sx = Math.max(0, Math.round(crop.x * sourceCanvas.width));
  const sy = Math.max(0, Math.round(crop.y * sourceCanvas.height));
  const sw = Math.max(1, Math.min(sourceCanvas.width - sx, Math.round(crop.width * sourceCanvas.width)));
  const sh = Math.max(1, Math.min(sourceCanvas.height - sy, Math.round(crop.height * sourceCanvas.height)));

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(sourceCanvas, sx, sy, sw, sh, 0, 0, out.width, out.height);
  return out;
}

export function drawNameDateStrip(
  canvas: HTMLCanvasElement,
  name: string,
  dateText: string,
  stripRatio = 0.17
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  const stripH = Math.max(36, Math.round(h * stripRatio));
  const photoAreaH = h - stripH;

  // Snapshot current image and redraw compressed slightly into top photoAreaH if needed
  const copy = document.createElement("canvas");
  copy.width = w;
  copy.height = h;
  copy.getContext("2d")?.drawImage(canvas, 0, 0);

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(copy, 0, 0, w, h, 0, 0, w, photoAreaH);

  // White strip with subtle top border
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, photoAreaH, w, stripH);
  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, photoAreaH);
  ctx.lineTo(w, photoAreaH);
  ctx.stroke();

  const cleanName = (name || "").trim().toUpperCase();
  const cleanDate = (dateText || "").trim();

  ctx.fillStyle = "#0F172A";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const lines: string[] = [];
  if (cleanName) lines.push(cleanName);
  if (cleanDate) lines.push(`DOP: ${cleanDate}`);

  if (lines.length === 0) return;

  if (lines.length === 1) {
    let fontSize = Math.max(12, Math.round(stripH * 0.48));
    ctx.font = `bold ${fontSize}px Arial, sans-serif`;
    while (ctx.measureText(lines[0]).width > w * 0.92 && fontSize > 9) {
      fontSize -= 1;
      ctx.font = `bold ${fontSize}px Arial, sans-serif`;
    }
    ctx.fillText(lines[0], w / 2, photoAreaH + stripH / 2);
  } else {
    let fontSizeName = Math.max(11, Math.round(stripH * 0.34));
    ctx.font = `bold ${fontSizeName}px Arial, sans-serif`;
    while (ctx.measureText(lines[0]).width > w * 0.92 && fontSizeName > 9) {
      fontSizeName -= 1;
      ctx.font = `bold ${fontSizeName}px Arial, sans-serif`;
    }
    ctx.fillText(lines[0], w / 2, photoAreaH + stripH * 0.34);

    const fontSizeDate = Math.max(10, Math.round(stripH * 0.29));
    ctx.font = `bold ${fontSizeDate}px Arial, sans-serif`;
    ctx.fillText(lines[1], w / 2, photoAreaH + stripH * 0.72);
  }
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Image export fail ho gayi."));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Preview banane me error."));
    reader.readAsDataURL(blob);
  });
}

export async function compressCanvasToTargetKb(
  canvas: HTMLCanvasElement,
  options: {
    targetKb: number;
    minKb?: number;
    maxKb?: number;
    mimeType?: "image/jpeg" | "image/webp" | "image/png";
    allowDownscaleIfNeeded?: boolean;
  }
): Promise<ProcessedImageResult> {
  const mimeType = options.mimeType || "image/jpeg";
  const maxBytes = (options.maxKb ?? options.targetKb) * 1024;
  const targetBytes = options.targetKb * 1024;

  let workingCanvas = canvas;
  let bestBlob = await canvasToBlob(workingCanvas, mimeType, 0.92);
  let bestQuality = 0.92;

  if (mimeType !== "image/png") {
    // Binary search JPEG/WebP quality to stay <= maxBytes and closest to targetBytes
    let low = 0.12;
    let high = 0.96;
    let candidateBlob: Blob | null = null;
    let candidateQ = 0.75;

    for (let i = 0; i < 9; i++) {
      const mid = (low + high) / 2;
      const blob = await canvasToBlob(workingCanvas, mimeType, mid);
      if (blob.size <= maxBytes) {
        candidateBlob = blob;
        candidateQ = mid;
        // If we are already close to targetBytes, still try slightly higher quality if under maxBytes
        if (blob.size >= targetBytes * 0.92 && blob.size <= maxBytes) {
          low = mid;
        } else {
          low = mid;
        }
      } else {
        high = mid;
      }
    }

    if (candidateBlob) {
      bestBlob = candidateBlob;
      bestQuality = candidateQ;
    } else {
      bestBlob = await canvasToBlob(workingCanvas, mimeType, 0.1);
      bestQuality = 0.1;
    }

    // If still above maxBytes and downscaling is allowed, shrink canvas progressively
    if (bestBlob.size > maxBytes && options.allowDownscaleIfNeeded) {
      let scale = 0.85;
      while (bestBlob.size > maxBytes && scale >= 0.25) {
        const scaled = document.createElement("canvas");
        scaled.width = Math.max(60, Math.round(canvas.width * scale));
        scaled.height = Math.max(60, Math.round(canvas.height * scale));
        const sctx = scaled.getContext("2d");
        if (sctx) {
          sctx.fillStyle = "#FFFFFF";
          sctx.fillRect(0, 0, scaled.width, scaled.height);
          sctx.imageSmoothingEnabled = true;
          sctx.imageSmoothingQuality = "high";
          sctx.drawImage(canvas, 0, 0, scaled.width, scaled.height);
          workingCanvas = scaled;

          let sLow = 0.15;
          let sHigh = 0.9;
          let sCand: Blob | null = null;
          let sQ = 0.6;
          for (let j = 0; j < 7; j++) {
            const m = (sLow + sHigh) / 2;
            const b = await canvasToBlob(workingCanvas, mimeType, m);
            if (b.size <= maxBytes) {
              sCand = b;
              sQ = m;
              sLow = m;
            } else {
              sHigh = m;
            }
          }
          if (sCand) {
            bestBlob = sCand;
            bestQuality = sQ;
            break;
          }
        }
        scale *= 0.8;
      }
    }
  }

  const dataUrl = await blobToDataUrl(bestBlob);
  return {
    blob: bestBlob,
    dataUrl,
    width: workingCanvas.width,
    height: workingCanvas.height,
    sizeBytes: bestBlob.size,
    qualityUsed: Math.round(bestQuality * 100),
  };
}

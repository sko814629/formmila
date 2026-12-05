import { PDFDocument } from "pdf-lib";
import { createRotatedCanvas, loadImageFromFile } from "./imageProcessor";

export interface ImagePdfItem {
  id: string;
  file: File;
  previewUrl: string;
  rotation: number;
}

export interface PdfProcessResult {
  blob: Blob;
  sizeBytes: number;
  pageCount: number;
}

export function validatePdfFile(file: File): string | null {
  const isPdf =
    file.type === "application/pdf" || /\.pdf$/i.test(file.name);
  if (!isPdf) {
    return "Galat file format! Kripya sirf PDF (.pdf) file upload karein.";
  }
  if (file.size > 35 * 1024 * 1024) {
    return "PDF file 35 MB se badi hai. Kripya chhoti file chunein.";
  }
  return null;
}

function canvasToJpegBytes(
  canvas: HTMLCanvasElement,
  quality: number
): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) {
          reject(new Error("PDF page convert karne me dikkat aayi."));
          return;
        }
        const buf = await blob.arrayBuffer();
        resolve(new Uint8Array(buf));
      },
      "image/jpeg",
      quality
    );
  });
}

export async function createPdfFromImages(
  items: ImagePdfItem[],
  options: {
    pageSize: "a4" | "fit";
    orientation: "portrait" | "landscape";
    jpegQuality: number;
    maxEdgePx: number;
  }
): Promise<PdfProcessResult> {
  if (items.length === 0) {
    throw new Error("Kripya kam se kam 1 photo upload karein.");
  }

  const pdfDoc = await PDFDocument.create();

  for (const item of items) {
    const img = await loadImageFromFile(item.file);
    const rotated = createRotatedCanvas(img, item.rotation);

    // Downscale huge phone camera photos cleanly if needed
    let drawCanvas = rotated;
    const maxDim = Math.max(rotated.width, rotated.height);
    if (maxDim > options.maxEdgePx) {
      const scale = options.maxEdgePx / maxDim;
      const resized = document.createElement("canvas");
      resized.width = Math.round(rotated.width * scale);
      resized.height = Math.round(rotated.height * scale);
      const rctx = resized.getContext("2d");
      if (rctx) {
        rctx.fillStyle = "#FFFFFF";
        rctx.fillRect(0, 0, resized.width, resized.height);
        rctx.imageSmoothingEnabled = true;
        rctx.imageSmoothingQuality = "high";
        rctx.drawImage(rotated, 0, 0, resized.width, resized.height);
        drawCanvas = resized;
      }
    }

    const jpgBytes = await canvasToJpegBytes(drawCanvas, options.jpegQuality);
    const embedded = await pdfDoc.embedJpg(jpgBytes);

    if (options.pageSize === "fit") {
      const page = pdfDoc.addPage([embedded.width, embedded.height]);
      page.drawImage(embedded, {
        x: 0,
        y: 0,
        width: embedded.width,
        height: embedded.height,
      });
    } else {
      // A4 size in PDF points (72 dpi): 595.28 x 841.89
      const a4W = options.orientation === "portrait" ? 595.28 : 841.89;
      const a4H = options.orientation === "portrait" ? 841.89 : 595.28;
      const margin = 24;
      const availW = a4W - margin * 2;
      const availH = a4H - margin * 2;

      const scale = Math.min(availW / embedded.width, availH / embedded.height);
      const drawW = embedded.width * scale;
      const drawH = embedded.height * scale;
      const x = (a4W - drawW) / 2;
      const y = (a4H - drawH) / 2;

      const page = pdfDoc.addPage([a4W, a4H]);
      page.drawImage(embedded, { x, y, width: drawW, height: drawH });
    }
  }

  const pdfBytes = await pdfDoc.save({ useObjectStreams: true });
  const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
  return {
    blob,
    sizeBytes: blob.size,
    pageCount: items.length,
  };
}

export async function compressPdfToTargetKb(
  file: File,
  targetKb: number,
  onProgress?: (status: string) => void
): Promise<PdfProcessResult> {
  const err = validatePdfFile(file);
  if (err) throw new Error(err);

  const rawBuffer = await file.arrayBuffer();
  const targetBytes = targetKb * 1024;

  // Dynamic import so pdfjs-dist only loads in browser
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

  let pdfProxy: import("pdfjs-dist").PDFDocumentProxy;
  try {
    const loadingTask = pdfjs.getDocument({ data: new Uint8Array(rawBuffer) });
    pdfProxy = await loadingTask.promise;
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message.toLowerCase() : "";
    if (msg.includes("password")) {
      throw new Error(
        "Yeh PDF password-protected hai. Pehle PDF ka password hata kar upload karein."
      );
    }
    throw new Error(
      "PDF file kholne me dikkat aayi. Kripya sahi aur bina lock wali PDF chunein."
    );
  }

  const numPages = pdfProxy.numPages;

  async function renderAllPages(scale: number, quality: number): Promise<Blob> {
    const outDoc = await PDFDocument.create();
    for (let pageNum = 1; pageNum <= numPages; pageNum++) {
      onProgress?.(`Page ${pageNum} / ${numPages} compress ho raha hai...`);
      const page = await pdfProxy.getPage(pageNum);
      const baseViewport = page.getViewport({ scale: 1 });
      const renderViewport = page.getViewport({ scale });

      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(renderViewport.width));
      canvas.height = Math.max(1, Math.round(renderViewport.height));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas error");

      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({
        canvasContext: ctx,
        viewport: renderViewport,
      }).promise;

      const jpgBytes = await canvasToJpegBytes(canvas, quality);
      const embedded = await outDoc.embedJpg(jpgBytes);
      const outPage = outDoc.addPage([baseViewport.width, baseViewport.height]);
      outPage.drawImage(embedded, {
        x: 0,
        y: 0,
        width: baseViewport.width,
        height: baseViewport.height,
      });
    }
    const bytes = await outDoc.save({ useObjectStreams: true });
    return new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
  }

  // Try balanced steps from crispest to smallest until <= targetBytes
  const attempts: { scale: number; quality: number }[] = [
    { scale: 1.5, quality: 0.72 },
    { scale: 1.35, quality: 0.58 },
    { scale: 1.15, quality: 0.48 },
    { scale: 1.0, quality: 0.38 },
    { scale: 0.85, quality: 0.32 },
    { scale: 0.72, quality: 0.25 },
  ];

  let bestBlob: Blob | null = null;
  for (const attempt of attempts) {
    const candidate = await renderAllPages(attempt.scale, attempt.quality);
    bestBlob = candidate;
    if (candidate.size <= targetBytes) {
      break;
    }
  }

  if (!bestBlob) {
    throw new Error("PDF compress nahi ho payi.");
  }

  return {
    blob: bestBlob,
    sizeBytes: bestBlob.size,
    pageCount: numPages,
  };
}

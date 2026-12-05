"use client";

import { useRef, useState } from "react";
import { Upload, Camera, AlertCircle } from "lucide-react";

interface ImageDropzoneProps {
  onFileSelected: (file: File) => void;
  title?: string;
  subtitle?: string;
  accept?: string;
  allowCamera?: boolean;
  error?: string | null;
}

export function ImageDropzone({
  onFileSelected,
  title = "Apni Photo Upload Karein",
  subtitle = "JPG, PNG ya WebP file chunein — drag & drop ya gallery se select karein",
  accept = "image/jpeg,image/png,image/webp",
  allowCamera = true,
  error,
}: ImageDropzoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    onFileSelected(files[0]);
  };

  return (
    <div className="space-y-3">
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
          ref={fileInputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
        {allowCamera && (
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              handleFiles(e.target.files);
              e.target.value = "";
            }}
          />
        )}

        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B2D5B]/10 text-[#0B2D5B]">
          <Upload className="h-7 w-7" />
        </div>
        <h3 className="text-lg font-bold text-[#0B2D5B]">{title}</h3>
        <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
          {subtitle}
        </p>

        <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-base font-bold text-white shadow-sm hover:bg-[#C2410C] active:scale-[0.99] transition-all cursor-pointer"
          >
            <Upload className="h-5 w-5" />
            Upload Karein (Gallery / File)
          </button>

          {allowCamera && (
            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#0B2D5B] bg-white px-5 py-3 text-sm font-bold text-[#0B2D5B] hover:bg-slate-100 cursor-pointer"
            >
              <Camera className="h-5 w-5" />
              Camera se Khinchein
            </button>
          )}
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
    </div>
  );
}

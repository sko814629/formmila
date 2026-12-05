# FormMitra - Sarkari Form Photo, Signature & PDF Tools

A mobile-first, 100% browser-based Next.js website built for Indian government exam aspirants (SSC, RRB NTPC, UPSC, Bank, Police). Zero login, zero server file uploads — all photo, signature, and PDF processing runs locally in the user's browser.

## Included Tools (Phase 1)

1. **Exam Photo Resizer** (`/photo-resizer`) — Exam presets, crop & rotate, target KB compression
2. **Signature Resizer** (`/signature-resizer`) — White background cleanup, crop/rotate, 10–40 KB compression
3. **Image Compressor (KB)** (`/image-compressor`) — Exact KB target compression (20 KB, 50 KB, 100 KB, custom)
4. **PDF Compressor** (`/pdf-compressor`) — Client-side PDF compression to 100–500 KB using `pdfjs-dist` + `pdf-lib`
5. **Photo with Name & Date** (`/photo-with-name-date`) — Clean white bottom strip with candidate name and DOP
6. **Age Calculator** (`/age-calculator`) — Cut-off date age breakdown + General/OBC/SC-ST eligibility
7. **Image to PDF** (`/image-to-pdf`) — Multi-photo to A4/Fit PDF with reorder and rotate
8. **Percentage / Marks Calculator** (`/percentage-calculator`) — Marks to %, % to Marks, CGPA to %, Subject-wise

## Admin Guide: How to Add or Update an Exam Preset

All exam presets and exam-specific SEO pages are driven by `src/data/presets.json`.
To add a new exam (without touching React component code):
1. Add a new object to the `"exams"` array in `src/data/presets.json`.
2. Rebuild (`npm run build`). Next.js automatically adds it to:
   - All tool preset dropdowns
   - `/exams` directory
   - Dedicated SEO page (`/<slug>`)
   - `sitemap.xml`

## Local Development

```bash
npm install
npm run dev
```

## Static Build & Cloudflare Pages Deployment

This project uses `output: "export"` in `next.config.ts`, generating a static `out/` directory ready for Cloudflare Pages (free tier):

```bash
npm run build
```

Set Cloudflare Pages build command to `npm run build` and build output directory to `out`.
Optional environment variable: `NEXT_PUBLIC_GA_ID` for Google Analytics 4.

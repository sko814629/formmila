import type { Metadata } from "next";
import { getToolBySlug } from "@/data/tools";
import { ToolPageShell } from "@/components/ToolPageShell";
import { PdfCompressorTool } from "@/components/tools/PdfCompressorTool";

const tool = getToolBySlug("/pdf-compressor")!;

export const metadata: Metadata = {
  title: tool.seoTitle,
  description: tool.seoDescription,
  alternates: { canonical: tool.slug },
};

export default function PdfCompressorPage() {
  return (
    <ToolPageShell tool={tool}>
      <PdfCompressorTool />
    </ToolPageShell>
  );
}

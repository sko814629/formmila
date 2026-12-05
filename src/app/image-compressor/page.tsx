import type { Metadata } from "next";
import { getToolBySlug } from "@/data/tools";
import { ToolPageShell } from "@/components/ToolPageShell";
import { ImageCompressorTool } from "@/components/tools/ImageCompressorTool";

const tool = getToolBySlug("/image-compressor")!;

export const metadata: Metadata = {
  title: tool.seoTitle,
  description: tool.seoDescription,
  alternates: { canonical: tool.slug },
};

export default function ImageCompressorPage() {
  return (
    <ToolPageShell tool={tool}>
      <ImageCompressorTool />
    </ToolPageShell>
  );
}

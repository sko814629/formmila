import type { Metadata } from "next";
import { getToolBySlug } from "@/data/tools";
import { ToolPageShell } from "@/components/ToolPageShell";
import { PhotoResizerTool } from "@/components/tools/PhotoResizerTool";

const tool = getToolBySlug("/photo-resizer")!;

export const metadata: Metadata = {
  title: tool.seoTitle,
  description: tool.seoDescription,
  alternates: { canonical: tool.slug },
};

export default function PhotoResizerPage() {
  return (
    <ToolPageShell tool={tool}>
      <PhotoResizerTool />
    </ToolPageShell>
  );
}

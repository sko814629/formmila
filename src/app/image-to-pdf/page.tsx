import type { Metadata } from "next";
import { getToolBySlug } from "@/data/tools";
import { ToolPageShell } from "@/components/ToolPageShell";
import { ImageToPdfTool } from "@/components/tools/ImageToPdfTool";

const tool = getToolBySlug("/image-to-pdf")!;

export const metadata: Metadata = {
  title: tool.seoTitle,
  description: tool.seoDescription,
  alternates: { canonical: tool.slug },
};

export default function ImageToPdfPage() {
  return (
    <ToolPageShell tool={tool}>
      <ImageToPdfTool />
    </ToolPageShell>
  );
}

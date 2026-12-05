import type { Metadata } from "next";
import { getToolBySlug } from "@/data/tools";
import { ToolPageShell } from "@/components/ToolPageShell";
import { NameDatePhotoTool } from "@/components/tools/NameDatePhotoTool";

const tool = getToolBySlug("/photo-with-name-date")!;

export const metadata: Metadata = {
  title: tool.seoTitle,
  description: tool.seoDescription,
  alternates: { canonical: tool.slug },
};

export default function PhotoWithNameDatePage() {
  return (
    <ToolPageShell tool={tool}>
      <NameDatePhotoTool />
    </ToolPageShell>
  );
}

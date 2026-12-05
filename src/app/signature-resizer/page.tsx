import type { Metadata } from "next";
import { getToolBySlug } from "@/data/tools";
import { ToolPageShell } from "@/components/ToolPageShell";
import { SignatureResizerTool } from "@/components/tools/SignatureResizerTool";

const tool = getToolBySlug("/signature-resizer")!;

export const metadata: Metadata = {
  title: tool.seoTitle,
  description: tool.seoDescription,
  alternates: { canonical: tool.slug },
};

export default function SignatureResizerPage() {
  return (
    <ToolPageShell tool={tool}>
      <SignatureResizerTool />
    </ToolPageShell>
  );
}

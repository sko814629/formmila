import type { Metadata } from "next";
import { getToolBySlug } from "@/data/tools";
import { ToolPageShell } from "@/components/ToolPageShell";
import { AgeCalculatorTool } from "@/components/tools/AgeCalculatorTool";

const tool = getToolBySlug("/age-calculator")!;

export const metadata: Metadata = {
  title: tool.seoTitle,
  description: tool.seoDescription,
  alternates: { canonical: tool.slug },
};

export default function AgeCalculatorPage() {
  return (
    <ToolPageShell tool={tool}>
      <AgeCalculatorTool />
    </ToolPageShell>
  );
}

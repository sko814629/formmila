import type { Metadata } from "next";
import { getToolBySlug } from "@/data/tools";
import { ToolPageShell } from "@/components/ToolPageShell";
import { PercentageCalculatorTool } from "@/components/tools/PercentageCalculatorTool";

const tool = getToolBySlug("/percentage-calculator")!;

export const metadata: Metadata = {
  title: tool.seoTitle,
  description: tool.seoDescription,
  alternates: { canonical: tool.slug },
};

export default function PercentageCalculatorPage() {
  return (
    <ToolPageShell tool={tool}>
      <PercentageCalculatorTool />
    </ToolPageShell>
  );
}

import rawData from "@/data/presets.json";

export interface PhotoPresetSpec {
  widthPx: number;
  heightPx: number;
  widthCm: number;
  heightCm: number;
  minKb: number;
  maxKb: number;
  targetKb: number;
  format: string;
  background: string;
  notes: string;
}

export interface ExamPreset {
  id: string;
  slug: string;
  name: string;
  fullName: string;
  category: string;
  popular: boolean;
  searchKeywords: string[];
  seoTitle: string;
  seoDescription: string;
  quickAnswer: string;
  notificationNote: string;
  photo: PhotoPresetSpec;
  signature: PhotoPresetSpec;
  documentPdf: {
    maxKb: number;
    notes: string;
  };
  ageLimit: {
    defaultCutoffDate: string;
    minAge: number;
    maxAge: number;
    notes: string;
  };
  faqs: { q: string; a: string }[];
}

export const SITE_CONFIG = rawData.siteConfig;
export const EXAM_PRESETS: ExamPreset[] = rawData.exams as ExamPreset[];

export function getExamBySlug(slug: string): ExamPreset | undefined {
  return EXAM_PRESETS.find((exam) => exam.slug === slug);
}

export function getExamById(id: string): ExamPreset | undefined {
  return EXAM_PRESETS.find((exam) => exam.id === id);
}

export function getPopularExams(): ExamPreset[] {
  return EXAM_PRESETS.filter((exam) => exam.popular);
}

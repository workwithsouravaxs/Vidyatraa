import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Custom Practice Paper Generator",
  description: "Generate topic-wise Class 10 practice papers and model exams tailored to your preparation level.",
  path: "/generator",
});

export default function GeneratorLayout({ children }: { children: React.ReactNode }) {
  return children;
}

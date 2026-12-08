import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Performance Analytics",
  description: "Review your Vidyatraa practice scores, exam accuracy, and study streak trends.",
  path: "/performance",
  noIndex: true,
});

export default function PerformanceLayout({ children }: { children: React.ReactNode }) {
  return children;
}

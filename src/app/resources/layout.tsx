import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Class 10 Board Study Resources & Notes",
  description:
    "Browse curated study notes, chapter formulas, and board exam preparation materials for students across India.",
  path: "/resources",
});

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return children;
}

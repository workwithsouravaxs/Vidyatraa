import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Board Exam Mock Tests",
  description:
    "Practice timed Class 10 board mock tests across subjects and measure your exam readiness on Vidyatraa.",
  path: "/mock-tests",
});

export default function MockTestsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

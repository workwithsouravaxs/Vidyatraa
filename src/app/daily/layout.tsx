import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Daily Practice Challenges",
  description: "Build exam consistency with daily Class 10 practice quizzes and XP streaks on Vidyatraa.",
  path: "/daily",
});

export default function DailyLayout({ children }: { children: React.ReactNode }) {
  return children;
}

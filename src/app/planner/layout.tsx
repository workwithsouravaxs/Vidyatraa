import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Smart Study Planner",
  description: "Organize board exam subjects, revision goals, and weekly timetables with the Vidyatraa study planner.",
  path: "/planner",
});

export default function PlannerLayout({ children }: { children: React.ReactNode }) {
  return children;
}

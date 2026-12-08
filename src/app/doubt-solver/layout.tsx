import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "AI Doubt Solver for Students",
  description:
    "Get instant step-by-step concept explanations for Mathematics, Science, and school board questions on Vidyatraa.",
  path: "/doubt-solver",
});

export default function DoubtSolverLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Scholarship Eligibility Checker",
  description:
    "Check your scholarship eligibility in seconds based on your state, academic marks, category, and annual family income on Vidyatraa.",
  path: "/eligibility",
  keywords: [
    "Scholarship eligibility checker",
    "AI scholarship matcher",
    "Student financial aid eligibility",
  ],
});

export default function EligibilityLayout({ children }: { children: React.ReactNode }) {
  return children;
}

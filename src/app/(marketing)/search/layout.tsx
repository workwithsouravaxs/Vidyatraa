import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Find Verified Scholarships in India",
  description:
    "Search and filter verified central, state government, and private scholarships across India by category, state, and academic profile.",
  path: "/search",
  keywords: [
    "Indian scholarships search",
    "State scholarships India",
    "Pre-matric scholarship",
    "Post-matric scholarship",
  ],
});

export default function SearchLayout({ children }: { children: React.ReactNode }) {
  return children;
}

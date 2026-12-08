import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Scholarships Portal",
  description:
    "Browse verified state and national scholarships in India. Canonical scholarship discovery lives at /search.",
  path: "/scholarships",
  canonicalPath: "/search",
  noIndex: true,
});

export default function ScholarshipsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

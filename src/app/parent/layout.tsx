import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Parent Guidance Centre",
  description: "Weekly study insights and exam support tools for parents on Vidyatraa.",
  path: "/parent",
  noIndex: true,
});

export default function ParentLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Document Checklist Vault",
  description: "Manage academic certificates and scholarship application checklists on Vidyatraa.",
  path: "/documents",
  noIndex: true,
});

export default function DocumentsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

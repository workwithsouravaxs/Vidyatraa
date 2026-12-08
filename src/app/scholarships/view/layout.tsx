import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Scholarship Details",
  description:
    "View eligibility criteria, financial aid benefits, application deadline, and official portal details for verified Indian scholarships.",
  path: "/scholarships/view",
  canonicalPath: "/search",
  noIndex: true,
});

export default function ScholarshipViewLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Courses, Study Notes & SCERT Books",
  description:
    "Access official SCERT and State Board textbooks, workbooks, worksheets, and study resources across 27 Indian states from Pre-Primary to Class 12 on Vidyatraa.",
  path: "/courses",
  keywords: [
    "SCERT textbooks",
    "State board workbooks",
    "Telangana SCERT textbooks",
    "DIKSHA official PDFs",
    "Vidyatraa Study Notes",
    "Board exam preparation",
  ],
});

export default function CoursesLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Courses, Study Notes & SCERT Books",
  description:
    "Access official Telangana SCERT Class 1 to 10 textbooks and workbooks, board study notes, formula guides, and exam prep modules on Vidyatraa.",
  path: "/courses",
  keywords: [
    "Telangana SCERT textbooks",
    "SCERT Class 10 workbooks",
    "Vidyatraa Study Notes",
    "Board exam preparation",
  ],
});

export default function CoursesLayout({ children }: { children: React.ReactNode }) {
  return children;
}

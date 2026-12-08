import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Student Micro-Internships & Projects",
  description:
    "Explore remote, hybrid, and entry-level micro-internships designed for school and college students across India to build skills and earn stipends.",
  path: "/internships",
  keywords: [
    "Student internships India",
    "High school micro-internships",
    "Remote student projects",
  ],
});

export default function InternshipsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

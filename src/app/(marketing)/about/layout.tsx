import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Vidyatraa — Story & Mission",
  description:
    "Learn about Vidyatraa’s mission, founded by Sourav Kumar and Co-Founder Akhila Kondamadugu, to connect students across India with free board prep and verified scholarships.",
  path: "/about",
  keywords: ["About Vidyatraa", "Sourav Kumar", "Akhila Kondamadugu", "Student success platform"],
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}

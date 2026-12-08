import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Vidyatraa Support",
  description:
    "Reach out to the Vidyatraa team for scholarship inquiries, student guidance, school outreach, or organization partnerships.",
  path: "/contact",
  keywords: ["Contact Vidyatraa", "Vidyatraa help desk", "Scholarship support"],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}

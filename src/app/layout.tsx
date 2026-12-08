import type { Metadata } from "next";
import { Fredoka, Nunito, Poppins } from "next/font/google";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, App as AntdApp } from "antd";
import { AuthProvider } from "@/context/AuthContext";
import AIAssistant from "@/components/AIAssistant";
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE } from "@/lib/seo";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vidyatraa | AI-Powered Scholarships, Board Prep & Student Internships",
    template: "%s | Vidyatraa",
  },
  description:
    "Vidyatraa is India's unified student success ecosystem. Match with verified scholarships, prepare for Class 10 boards with SCERT textbooks & mock tests, and apply to student micro-internships.",
  keywords: [
    "Vidyatraa",
    "Vidyatraa Prep",
    "Scholarships for Indian students",
    "Class 10 board exam prep",
    "Telangana SCERT textbooks",
    "SSC mock tests",
    "State board study notes",
    "EWS student scholarships",
    "AI scholarship matcher",
    "Student micro-internships",
    "Pre-matric scholarships",
    "Post-matric scholarships",
    "Indian education grants",
  ],
  authors: [{ name: "Vidyatraa Team", url: SITE_URL }],
  creator: "Vidyatraa Team",
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    title: "Vidyatraa | AI-Powered Scholarships, Board Prep & Student Internships",
    description:
      "Match with verified scholarships, prepare for Class 10 boards with official SCERT study resources, and discover student micro-internships across India.",
    siteName: SITE_NAME,
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vidyatraa | AI-Powered Scholarships, Board Prep & Student Internships",
    description:
      "Unified student ecosystem for Class 10 board exam preparation, verified scholarship matching, and student micro-internships.",
    images: [SOCIAL_IMAGE.url],
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}${SOCIAL_IMAGE.url}`,
      email: "workwithsouravaxs@gmail.com",
      description:
        "India's unified student success ecosystem offering verified scholarships, SCERT textbooks and board exam prep, and student micro-internships.",
      sameAs: ["https://www.instagram.com/vidyatraa.app/"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${nunito.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-[#173321]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <AntdRegistry>
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: "#0f5d3b",
                borderRadius: 12,
                fontFamily: "var(--font-nunito), var(--font-poppins)",
              },
              components: {
                Button: {
                  controlHeight: 40,
                  fontWeight: 600,
                },
              },
            }}
          >
            <AntdApp>
              <AuthProvider>
                <div className="flex flex-col min-h-screen">
                  {children}
                </div>
                <AIAssistant />
              </AuthProvider>
            </AntdApp>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}

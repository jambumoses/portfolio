import type { Metadata } from "next";
import "./globals.css";
import "aos/dist/aos.css";
import "./css/header.css";
import "./css/responsive/mobileHeader.css";
import "./css/footer.css";
import "./css/responsive/mobileFooter.css";
import "./css/app.css";
import "./css/fonts.css";

import "./css/work.css";
import "./css/contact.css";
import "./css/cv.css";
import "./css/responsive/mobileContent.css";

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ReduxProvider from "@/components/ReduxProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { asset } from "@/lib/utils";
import {
  personJsonLd,
  SHARE_IMAGE,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: SITE_TITLE,
    template: "%s | Jambu Moses",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Jambu Moses Portfolio",
  authors: [{ name: "Jambu Moses", url: `${SITE_URL}/` }],
  creator: "Jambu Moses",
  keywords: [
    "Jambu Moses",
    "software engineer Uganda",
    "senior software engineer Kampala",
    "full stack developer Uganda",
    "React developer Kampala",
    "Next.js developer",
    "React Native developer",
    "Node.js developer",
    "Laravel developer Uganda",
    "DevOps engineer Uganda",
    "cyber security Uganda",
    "portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Jambu Moses",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_UG",
    firstName: "Jambu",
    lastName: "Moses",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="relative font-roboto font-poppins antialiased"
        suppressHydrationWarning
      >
        {/* .ico fallback for browsers without SVG favicon support (app/icon.svg is the main icon). */}
        <link rel="icon" href={asset("/favicon.ico")} sizes="32x32" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ReduxProvider>
          <TooltipProvider>
            <Header />
            {children}
            <Footer />
          </TooltipProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}

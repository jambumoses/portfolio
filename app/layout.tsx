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

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ReduxProvider from "@/components/ReduxProvider";
import { TooltipProvider } from "@/components/ui/tooltip";

export const metadata: Metadata = {
  title: "Jambu Moses | Senior Software Engineer",
  description:
    "Jambu Moses: senior software engineer and full stack developer in Kampala, Uganda, with 6+ years building scalable enterprise software, REST APIs, mobile apps, DevOps pipelines and secure systems.",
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

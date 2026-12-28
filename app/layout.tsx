import type { Metadata } from "next";
import { themeBootstrap } from "@/lib/themeBootstrap";
import "./globals.css";
import "./theme-dark.css";
import "./motion.css";
import { ScrollMotion } from "@/components/ScrollMotion";

export const metadata: Metadata = {
  title: "Vinsen Ambar — QA Engineer Portfolio",
  description:
    "Explore Vinsen Ambar's quality assurance experience, projects, and skills.",
  // Keep indexing disabled until every public case study has been reviewed.
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          id="va-theme-stability-v41"
          dangerouslySetInnerHTML={{ __html: themeBootstrap }}
        />
      </head>
      <body>
        {children}
        <ScrollMotion />
      </body>
    </html>
  );
}

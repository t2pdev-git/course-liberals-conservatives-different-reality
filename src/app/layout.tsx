import type { Metadata } from "next";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "./globals.css";
import { CourseProgressProvider } from "@/context/CourseProgressContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "Why Liberals and Conservatives See a Different Reality",
    template: "%s | Different Reality",
  },
  description:
    "An interactive educational guide to RuminationNation's breakdown of Jonathan Haidt's The Righteous Mind—featuring flat-vector diagrams, interactive simulators, and 35 approved quiz questions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-parchment text-charcoal font-sans antialiased">
        <CourseProgressProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
              {children}
            </main>
            <SiteFooter />
          </div>
        </CourseProgressProvider>
      </body>
    </html>
  );
}

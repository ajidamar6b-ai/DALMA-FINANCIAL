import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "DALMA — Daily Margin",
  description:
    "Financial markets, trading information, analysis, and education.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen w-full overflow-x-hidden bg-[#06070b] text-white">
          <SiteHeader />

          <main className="w-full max-w-full overflow-x-hidden">
            {children}
          </main>

          <SiteFooter />
        </div>
      </body>
    </html>
  );
}

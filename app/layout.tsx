import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "../components/site-header";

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
      <body className="min-h-screen overflow-x-hidden bg-[#06070b] text-white">
        <SiteHeader />

        <main className="w-full max-w-full overflow-x-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}

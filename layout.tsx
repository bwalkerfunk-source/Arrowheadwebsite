import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sourceSansPro = localFont({
  src: [
    { path: "../../public/fonts/SourceSansPro.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/SourceSansProSemibold.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/SourceSansProBold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Home - Arrowhead Post Acute",
  description: "Arrowhead Post Acute offers skilled nursing and rehabilitation care in Jonesboro, Georgia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sourceSansPro.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MYCELIUM — Drug Intelligence Platform",
  description:
    "MYCELIUM: Evidence-Centered Digital Drug Intelligence Platform. " +
    "Transforms fragmented digital traces into structured, explainable, " +
    "investigator-verifiable intelligence for law enforcement.",
  keywords: ["drug intelligence", "digital forensics", "law enforcement", "blockchain analysis"],
  robots: "noindex, nofollow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

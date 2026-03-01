import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "@chatscope/chat-ui-kit-styles/dist/default/styles.min.css";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-primary",
});

export const metadata: Metadata = {
  title: "Eitan Nifco | Strategy & Operations",
  description:
    "Professional website for Eitan Nifco, focused on strategy, operations, and data-driven execution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={manrope.variable}>{children}</body>
    </html>
  );
}

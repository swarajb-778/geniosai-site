import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Geist } from "next/font/google";
import SuppressHydrationWarnings from "@/components/SuppressHydrationWarnings";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "GeniosAI — Agentic AI for Finance",
  description:
    "GeniosAI is an agentic AI platform designed to eliminate non-billable overhead in finance using autonomous AI agents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <SuppressHydrationWarnings />
        {children}
      </body>
    </html>
  );
}

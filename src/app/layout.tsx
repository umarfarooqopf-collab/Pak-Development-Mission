import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { AccessibilityProvider } from "@/components/accessibility-provider";
import { AccessibilityMenu } from "@/components/accessibility-menu";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pak Development Mission (PDM)",
  description: "NGO working towards community development, education, and health.",
  icons: {
    icon: "/logos/pdm.png",
    apple: "/logos/pdm.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-white text-gray-900 min-h-screen`}
      >
        <AccessibilityProvider>
          <Providers>
            {children}
            <AccessibilityMenu />
          </Providers>
        </AccessibilityProvider>
      </body>
    </html>
  );
}

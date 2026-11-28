import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/siteConfig";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.brandName} | Digital Systems, Web Architecture & Workflow Automation`,
  description: siteConfig.brandDescription,
  keywords: [
    "Addion Business Solutions",
    "Website Design and Development",
    "Business Automation n8n",
    "Brand Identity Design",
    "Executive Agency",
    "Poster Design",
  ],
  authors: [{ name: siteConfig.founder.name }],
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  metadataBase: new URL("https://addionbusiness.com"),
  openGraph: {
    title: `${siteConfig.brandName} | Scale Your Business with Digital Systems`,
    description: siteConfig.brandDescription,
    siteName: siteConfig.brandName,
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${fontSans.variable}`}>
      <body className="bg-[#080808] text-white font-sans antialiased selection:bg-white selection:text-[#080808]">
        {children}
      </body>
    </html>
  );
}

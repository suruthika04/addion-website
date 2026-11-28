import React from "react";
import { Navbar } from "@/components/Navbar";
import { BackgroundTexture } from "@/components/BackgroundTexture";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { BookService } from "@/components/BookService";
import { Founder } from "@/components/Founder";
import { ConversionBanner } from "@/components/ConversionBanner";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#080808] text-white overflow-hidden selection:bg-white selection:text-[#080808]">
      {/* Background Architectural Textures & Radial Contours */}
      <BackgroundTexture />

      {/* Top Navigation */}
      <Navbar />

      {/* Main Page Flow */}
      <main className="relative z-10 flex flex-col">
        {/* Hero Section */}
        <Hero />

        {/* Core Services Section */}
        <Services />

        {/* Process / How We Work Section */}
        <Process />

        {/* Book Your Service Section */}
        <BookService />

        {/* Founder Section */}
        <Founder />

        {/* Direct WhatsApp Conversion Banner */}
        <ConversionBanner />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Bottom-Right WhatsApp Button */}
      <FloatingWhatsApp />
    </div>
  );
}

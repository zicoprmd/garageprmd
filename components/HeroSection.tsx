"use client";

import { MessageCircle, ArrowDown } from "lucide-react";

const WA_NUMBER = "6285770207572";

export default function HeroSection() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      "Halo, saya ingin konsultasi mengenai servis motor [Sebutkan Jenis Motor] saya..."
    );
    window.open(`https://wa.me/${WA_NUMBER}?text=${message}`, "_blank", "noopener,noreferrer");
  };

  const scrollToServices = () => {
    const element = document.getElementById("layanan");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background Pattern */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-garage-bg-secondary via-garage-bg to-garage-bg"
        aria-hidden="true"
      />
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-garage-card/50 border border-garage-border rounded-full px-4 py-2 mb-8" role="status">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true" />
          <span className="text-sm text-gray-300">By Appointment Only</span>
        </div>

        {/* Headline - Updated for Motorcycle Focus */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
          Perawatan Motor Presisi
          <br />
          <span className="text-garage-accent-orange">di Tangan Mechanical Engineer</span>
        </h1>

        {/* Sub-headline - Updated for Motorcycle Focus */}
        <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          Spesialis diagnosa dan perbaikan ringan sepeda motor dengan standar teknik mesin.
          Pengerjaan teliti, personal, dan berlokasi di private garage.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handleWhatsAppClick}
            className="w-full sm:w-auto bg-garage-accent-orange hover:bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 shadow-lg shadow-orange-500/20 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-black"
            aria-label="Jadwalkan konsultasi via WhatsApp"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            Jadwalkan Konsultasi (WA)
          </button>
          <button
            onClick={scrollToServices}
            className="w-full sm:w-auto bg-garage-card hover:bg-garage-bg-secondary border border-garage-border text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
            aria-label="Lihat daftar layanan dan estimasi biaya"
          >
            Lihat Estimasi Biaya
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-gray-500 text-sm" role="list">
          {[
            { label: "Spesialis Motor" },
            { label: "Diagnosa Data-Driven" },
            { label: "Quick & Precise" },
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-2" role="listitem">
              <svg
                className="w-5 h-5 text-garage-accent-orange"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToServices}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded-lg p-2"
        aria-label="Scroll ke daftar layanan"
      >
        <ArrowDown className="w-6 h-6" aria-hidden="true" />
      </button>
    </section>
  );
}

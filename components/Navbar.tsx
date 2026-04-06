"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const WA_NUMBER = "6285770207572";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      action();
    }
  };

  return (
    <header>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-black/90 backdrop-blur-md border-b border-garage-border"
            : "bg-transparent"
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-garage-accent-orange rounded-lg"
              aria-label="Garageprmd - Kembali ke atas"
            >
              <div className="w-10 h-10 bg-garage-accent-orange rounded-lg flex items-center justify-center">
                <span className="font-bold text-black text-lg">G</span>
              </div>
              <span className="font-bold text-xl tracking-tight">Garageprmd</span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8" role="list">
              {[
                { id: "layanan", label: "Layanan" },
                { id: "proses", label: "Proses" },
                { id: "lokasi", label: "Lokasi" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  onKeyDown={(e) => handleKeyDown(e, () => scrollToSection(item.id))}
                  className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-garage-accent-orange rounded px-2 py-1"
                  role="listitem"
                >
                  {item.label}
                </button>
              ))}
              <a
                href={`https://wa.me/${WA_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-garage-accent-orange hover:bg-orange-500 text-white px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-black"
                aria-label="Hubungi kami via WhatsApp"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Hubungi Kami
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              onKeyDown={(e) => handleKeyDown(e, () => setIsMobileMenuOpen(!isMobileMenuOpen))}
              className="md:hidden p-2 text-white focus:outline-none focus:ring-2 focus:ring-garage-accent-orange rounded-lg"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? "Tutup menu" : "Buka menu"}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={cn(
            "md:hidden transition-all duration-300",
            isMobileMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
          )}
          aria-hidden={!isMobileMenuOpen}
        >
          <div className="bg-garage-bg-secondary border-t border-garage-border px-4 py-4 space-y-4">
            {[
              { id: "layanan", label: "Layanan" },
              { id: "proses", label: "Proses" },
              { id: "lokasi", label: "Lokasi" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                onKeyDown={(e) => handleKeyDown(e, () => scrollToSection(item.id))}
                className="block w-full text-left text-gray-300 hover:text-white py-2 focus:outline-none focus:ring-2 focus:ring-garage-accent-orange rounded px-2"
              >
                {item.label}
              </button>
            ))}
            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-garage-accent-orange hover:bg-orange-500 text-white px-5 py-3 rounded-lg font-semibold text-center focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-garage-bg-secondary"
              aria-label="Hubungi kami via WhatsApp"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

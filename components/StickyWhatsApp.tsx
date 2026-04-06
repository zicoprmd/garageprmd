"use client";

import { useState, useEffect, useCallback } from "react";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const WA_NUMBER = "6285770207572";

export default function StickyWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    // Delay appearance for entrance animation
    const timer = setTimeout(() => {
      setIsVisible(true);
      setHasAnimated(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleClick = useCallback(() => {
    const message = encodeURIComponent(
      "Halo, saya ingin konsultasi mengenai servis motor [Sebutkan Jenis Motor] saya..."
    );
    window.open(`https://wa.me/${WA_NUMBER}?text=${message}`, "_blank", "noopener,noreferrer");
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <button
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn(
        "fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-black",
        "hover:scale-110 active:scale-95",
        isVisible && hasAnimated ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none"
      )}
      style={{
        boxShadow: "0 4px 20px rgba(34, 197, 94, 0.4)",
      }}
      aria-label="Chat dengan kami via WhatsApp"
    >
      <MessageCircle className="w-7 h-7" aria-hidden="true" />
    </button>
  );
}

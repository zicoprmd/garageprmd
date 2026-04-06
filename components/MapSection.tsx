"use client";

import { MapPin, Navigation, Clock } from "lucide-react";

export default function MapSection() {
  const handleOpenMaps = () => {
    const address = encodeURIComponent("Jl. Marsekal Surya Dharma No.62, Tangerang");
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, "_blank");
  };

  return (
    <section id="lokasi" className="py-20 md:py-28 bg-garage-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-garage-accent-orange font-semibold text-sm uppercase tracking-wider">
            Find Us
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Lokasi Workshop
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Map Placeholder */}
          <div className="relative">
            <div className="aspect-video bg-garage-card border border-garage-border rounded-2xl overflow-hidden relative">
              {/* Google Maps Embed Placeholder */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2!2d106.8!3d-6.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMDAuMCJTIDEwNsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sid!4v1234567890"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Floating CTA */}
            <button
              onClick={handleOpenMaps}
              className="absolute top-4 right-4 bg-garage-accent-orange hover:bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all hover:scale-105 shadow-lg"
            >
              <Navigation className="w-4 h-4" />
              Buka di Google Maps
            </button>
          </div>

          {/* Right: Info */}
          <div className="space-y-8">
            {/* Address Card */}
            <div className="bg-garage-card border border-garage-border rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-garage-accent-orange/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-garage-accent-orange" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Alamat Workshop</h3>
                  <p className="text-gray-400">Jl. Marsekal Surya Dharma No.62</p>
                  <p className="text-gray-400">Tangerang, Indonesia</p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-garage-card border border-garage-border rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-garage-accent-orange/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-garage-accent-orange" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Jam Operasional</h3>
                  <p className="text-gray-400">Senin - Sabtu: 08:00 - 17:00</p>
                  <p className="text-gray-400">Minggu: By Appointment</p>
                </div>
              </div>
            </div>

            {/* Location Context */}
            <div className="bg-gradient-to-r from-garage-accent-orange/10 to-transparent border border-garage-accent-orange/30 rounded-2xl p-6">
              <p className="text-gray-300 leading-relaxed">
                Berlokasi di area residensial <strong>Tangerang</strong> untuk lingkungan kerja
                yang lebih fokus dan tenang. Area yang strategis dan mudah diakses dari
                berbagai penjuru Tangerang dan sekitarnya.
              </p>
            </div>

            {/* CTA */}
            <button
              onClick={handleOpenMaps}
              className="w-full bg-garage-card hover:bg-garage-bg-secondary border border-garage-border text-white px-6 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 transition-all hover:scale-[1.02]"
            >
              <MapPin className="w-5 h-5" />
              Get Directions
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

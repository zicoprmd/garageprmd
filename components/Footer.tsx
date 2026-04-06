"use client";

import { Phone, Mail, MapPin, Clock, Bike } from "lucide-react";

const WA_NUMBER = "6285770207572";

export default function Footer() {
  return (
    <footer className="bg-garage-bg border-t border-garage-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-garage-accent-orange rounded-xl flex items-center justify-center">
                <Bike className="w-6 h-6 text-black" aria-hidden="true" />
              </div>
              <span className="font-bold text-2xl tracking-tight">Garageprmd</span>
            </div>
            <p className="text-gray-400 max-w-md leading-relaxed">
              Spesialis perawatan dan perbaikan ringan sepeda motor dengan standar teknik mesin.
              Quick & precise service di private garage tanpa keramaian bengkel umum.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`https://wa.me/${WA_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-garage-accent-orange rounded"
                  aria-label="Hubungi via WhatsApp"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  +62 857 7020 7572
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-4 h-4" aria-hidden="true" />
                permadihome@gmail.com
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-bold text-lg mb-4">Jam Operasional</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>Senin - Sabtu</span>
              </li>
              <li className="text-gray-400 pl-7">08:00 - 17:00</li>
              <li className="flex items-center gap-3 text-gray-400 mt-4">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>By Appointment</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-garage-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            2024 Garageprmd. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Jl. Marsekal Surya Dharma No.62, Tangerang
          </p>
        </div>
      </div>
    </footer>
  );
}

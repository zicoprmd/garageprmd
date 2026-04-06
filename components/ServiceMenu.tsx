"use client";

import { Bike, Zap, Wrench, ClipboardCheck } from "lucide-react";

const services = [
  {
    icon: Settings,
    name: "Precision Tune-Up",
    description: "Pembersihan sistem pembakaran, penyetelan katup, dan kalibrasi sensor (khusus injeksi) dengan standar teknik mesin yang presisi.",
    price: "Rp 350.000",
  },
  {
    icon: Zap,
    name: "Electrical Diagnostics",
    description: "Urutan kabel, perbaikan sistem pengisian, dan diagnosa kelistrikan motor menggunakan multimeter dan alat ukur akurat.",
    price: "Rp 250.000",
  },
  {
    icon: Wrench,
    name: "Light Mechanical Repair",
    description: "Ganti seal, perbaikan pengereman, servis CVT/Rantai, dan penggantian komponen fast-moving dengan presisi.",
    price: "Rp 200.000",
  },
  {
    icon: ClipboardCheck,
    name: "Consultation & Engineering Check",
    description: "Jasa diagnosa mendalam untuk masalah motor yang sulit ditemukan di bengkel biasa. Solusi teknik dari Mechanical Engineer.",
    price: "Rp 150.000",
  },
] as const;

// Import Settings from lucide
import { Settings } from "lucide-react";

export default function ServiceMenu() {
  return (
    <section id="layanan" className="py-20 md:py-28 bg-garage-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-garage-accent-orange font-semibold text-sm uppercase tracking-wider">
            Service Menu
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Layanan Kami
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
            Spesialis perawatan dan perbaikan ringan sepeda motor dengan pendekatan engineering
          </p>
        </div>

        {/* Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-garage-card border border-garage-border rounded-2xl p-6 transition-all duration-300 hover:border-garage-accent-orange/50 hover:transform hover:-translate-y-1"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-garage-bg-secondary rounded-lg flex items-center justify-center group-hover:bg-garage-accent-orange/10 transition-colors">
                  <service.icon className="w-6 h-6 text-garage-accent-orange" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold mb-2">{service.name}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {service.description}
              </p>

              {/* Price */}
              <div className="pt-4 border-t border-garage-border">
                <div className="flex items-baseline gap-1">
                  <span className="text-gray-500 text-sm">Mulai dari</span>
                  <span className="text-xl font-bold text-garage-accent-orange">
                    {service.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Small Note - Appointment Reminder */}
        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-2 bg-garage-accent-orange/10 border border-garage-accent-orange/30 rounded-lg px-5 py-3 text-sm text-garage-accent-orange">
            <Bike className="w-4 h-4" aria-hidden="true" />
            <span>Kami mengutamakan kualitas pengerjaan satu per satu. Harap membuat janji temu terlebih dahulu.</span>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 bg-garage-card/50 border border-garage-border rounded-lg px-4 py-3 text-sm text-gray-400">
            <svg
              className="w-4 h-4 text-yellow-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Harga final ditentukan setelah diagnosa teknis di lokasi
          </div>
        </div>
      </div>
    </section>
  );
}

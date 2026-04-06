"use client";

import { CheckCircle2, Calendar, Bike, Sparkles } from "lucide-react";

const benefits = [
  "Lokasi private garage — tenang, fokus, tanpa keramaian",
  "Spesialis ringan & menengah — quick service tanpa quality compromise",
  "Konsultasi langsung 1-on-1 dengan Mechanical Engineer",
  "Tidak ada noise dan crowd seperti bengkel motor besar",
  "Quality control personal untuk setiap motor",
  "Overhead rendah = investasi lebih besar di tools & parts berkualitas",
];

export default function PrivateWorkshop() {
  return (
    <section id="workshop" className="py-20 md:py-28 bg-garage-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            <span className="text-garage-accent-orange font-semibold text-sm uppercase tracking-wider">
              Private Workshop Experience
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Quick & Precise Service,
              <br />
              <span className="text-garage-accent-orange">Tanpa Keramaian Bengkel</span>
            </h2>
            <p className="mt-6 text-gray-400 text-lg leading-relaxed">
              Workshop kami beroperasi dari garasi private dengan lingkungan yang kondusif
              untuk pengerjaan yang fokus dan teliti. Tanpa keramaian bengkel motor umum,
              motor Anda mendapat perhatian penuh pada setiap detail.
            </p>

            {/* Benefits List */}
            <ul className="mt-8 space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-garage-accent-orange mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span className="text-gray-300">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Appointment Badge */}
            <div className="mt-10 inline-flex items-center gap-3 bg-garage-card border border-garage-border rounded-xl px-6 py-4">
              <Calendar className="w-6 h-6 text-garage-accent-orange" aria-hidden="true" />
              <div>
                <p className="font-semibold">By Appointment Only</p>
                <p className="text-sm text-gray-400">Kami menghargai waktu Anda dengan penjadwalan yang terstruktur</p>
              </div>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative">
            {/* Main Image/Visual */}
            <div className="aspect-square bg-garage-card border border-garage-border rounded-3xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-garage-accent-orange/10 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Placeholder Visual */}
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto bg-garage-bg-secondary rounded-2xl flex items-center justify-center mb-6 border border-garage-border">
                    <Bike className="w-16 h-16 text-garage-accent-orange" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Private Motorcycle Lab</h3>
                  <p className="text-gray-400">Jl. Marsekal Surya Dharma No.62, Tangerang</p>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-garage-accent-orange/20 rounded-full blur-2xl" />
              <div className="absolute bottom-4 left-4 w-32 h-32 bg-garage-accent-blue/10 rounded-full blur-2xl" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-garage-accent-orange text-white rounded-xl px-5 py-3 shadow-lg">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
                <span className="font-semibold">Quick & Precise</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

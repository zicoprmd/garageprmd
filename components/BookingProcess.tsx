"use client";

import { MessageCircle, Calendar, Wrench } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Konsultasi via WA",
    description: "Hubungi kami melalui WhatsApp untuk diskusi awal tentang masalah motor Anda.",
  },
  {
    number: "02",
    icon: Calendar,
    title: "Penjadwalan Slot",
    description: "Atur jadwal yang sesuai dengan ketersediaan Anda. Kami beroperasi by appointment.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Diagnosa & Pengerjaan",
    description: "Motor Anda ditangani langsung dengan standar teknik dan pengerjaan yang teliti.",
  },
];

export default function BookingProcess() {
  return (
    <section id="proses" className="py-20 md:py-28 bg-garage-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-garage-accent-orange font-semibold text-sm uppercase tracking-wider">
            Simple Process
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Cara Kerja Kami
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
            Tiga langkah mudah untuk memulai perawatan motor Anda
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line (Desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[calc(50%+3rem)] right-[calc(-50%+3rem)] h-0.5 bg-gradient-to-r from-garage-accent-orange to-transparent z-0" />
              )}

              {/* Step Card */}
              <div className="relative z-10 bg-garage-card border border-garage-border rounded-2xl p-8 text-center transition-all duration-300 hover:border-garage-accent-orange/50">
                {/* Step Number */}
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-garage-accent-orange/10 text-garage-accent-orange font-bold mb-6">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 mx-auto bg-garage-bg-secondary rounded-xl flex items-center justify-center mb-6">
                  <step.icon className="w-8 h-8 text-garage-accent-orange" aria-hidden="true" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href={`https://wa.me/6285770207572?text=${encodeURIComponent("Halo, saya ingin booking appointment untuk servis motor saya.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-garage-accent-orange hover:bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 shadow-lg shadow-orange-500/20 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-black"
            aria-label="Mulai booking via WhatsApp"
          >
            <MessageCircle className="w-6 h-6" aria-hidden="true" />
            Mulai dari WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

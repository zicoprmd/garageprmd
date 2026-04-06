"use client";

import { Cpu, Ruler, UserCheck } from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "Diagnosa Akurat",
    description: "Menggunakan data dan alat ukur, bukan spekulasi. Setiap keputusan berdasarkan pembacaan sensor dan analisis teknis untuk motor Anda.",
  },
  {
    icon: Ruler,
    title: "Standar Teknik",
    description: "Pengerjaan dengan torsi dan presisi sesuai manual pabrikan. Setiap komponen dikencangkan dengan spesifikasi yang tepat untuk keawetan motor.",
  },
  {
    icon: UserCheck,
    title: "Konsultasi Privat",
    description: "Penjelasan teknis langsung dari Mechanical Engineer, bukan asisten. Anda mendapat akses langsung ke keahlian kami untuk motor Anda.",
  },
];

export default function EngineersEdge() {
  return (
    <section id="edge" className="py-20 md:py-28 bg-garage-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-garage-accent-orange font-semibold text-sm uppercase tracking-wider">
            Keunggulan Kami
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            The Engineer's Edge
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
            Pendekatan teknik yang membedakan kami dari bengkel motor konvensional
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-garage-card border border-garage-border rounded-2xl p-8 transition-all duration-300 hover:border-garage-accent-orange/50 hover:shadow-lg hover:shadow-orange-500/10"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-garage-bg-secondary rounded-xl flex items-center justify-center mb-6 group-hover:bg-garage-accent-orange/10 transition-colors">
                <feature.icon className="w-7 h-7 text-garage-accent-orange" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-garage-accent-orange/5 to-transparent rounded-br-2xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

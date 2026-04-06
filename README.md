# Garageprmd - Motorcycle Precision Workshop

Landing page untuk bengkel spesialis motor dengan pendekatan Mechanical Engineering.

**Live URL:** https://garage.zicozema.my.id

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Language:** TypeScript

## Getting Started

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout + SEO metadata + JSON-LD
│   ├── page.tsx         # Main landing page
│   ├── globals.css      # Global styles + Tailwind
│   ├── error.tsx        # Error boundary
│   └── not-found.tsx    # 404 page
├── components/
│   ├── Navbar.tsx           # Sticky navigation + mobile menu
│   ├── HeroSection.tsx      # Hero + CTAs
│   ├── EngineersEdge.tsx    # 3-column features
│   ├── ServiceMenu.tsx      # 4 services grid
│   ├── PrivateWorkshop.tsx  # Workshop benefits
│   ├── BookingProcess.tsx   # 3-step booking flow
│   ├── MapSection.tsx       # Google Maps + address
│   ├── Footer.tsx           # Brand + contact info
│   └── StickyWhatsApp.tsx   # Mobile WhatsApp FAB
├── lib/utils.ts
├── public/favicon.svg
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Services

| Service | Starting Price |
|---------|---------------|
| Precision Tune-Up | Rp 350.000 |
| Electrical Diagnostics | Rp 250.000 |
| Light Mechanical Repair | Rp 200.000 |
| Consultation & Engineering Check | Rp 150.000 |

## Contact

- **WhatsApp:** 0857 7020 7572
- **Email:** permadihome@gmail.com
- **Address:** Jl. Marsekal Surya Dharma No.62, Tangerang
- **Hours:** Senin - Sabtu, 08:00 - 17:00 (By Appointment)

## SEO

- LocalBusiness JSON-LD Schema
- OpenGraph + Twitter Cards
- Semantic HTML + ARIA labels
- Mobile-first responsive design

---

Built with Next.js + Tailwind CSS

# Garageprmd - Motorcycle Precision Workshop Landing Page

## 1. Project Overview

**Project Name:** Garageprmd Landing Page
**Type:** Professional service landing page (Indonesian language)
**Core Functionality:** High-converting landing page for a motorcycle precision workshop, designed to convert mobile visitors into booked appointments via WhatsApp.
**Target Users:** Motorcycle owners in Jakarta seeking professional mechanical engineering services for light/medium repairs.
**Focus:** Motorcycles (Sepeda Motor) only, Quick & Precise Service, Private Garage environment.

---

## 2. Visual & Design Specification

### Color Palette
| Role | Color | Hex |
|------|-------|-----|
| Background Primary | Deep Charcoal | `#0a0a0a` |
| Background Secondary | Dark Slate | `#111827` |
| Background Card | Charcoal | `#1f2937` |
| Accent Primary | Safety Orange | `#f97316` |
| Accent Secondary | Industrial Blue | `#1e40af` |
| Text Primary | White | `#ffffff` |
| Text Secondary | Gray | `#9ca3af` |
| Text Muted | Dark Gray | `#6b7280` |
| Border | Subtle | `#374151` |

### Typography
- **Font Family:** Inter (Google Fonts)
- **Headings:** Bold, tracking tight
- **Body:** Regular weight, comfortable line height
- **Scale:** Mobile-first with fluid scaling

### Visual Style
- Heavy-duty, clean, technical aesthetic
- Focus on precision and personal attention
- Card-based sections with subtle borders
- Generous whitespace for premium feel
- Orange CTAs for maximum contrast

---

## 3. Page Structure & Sections

### 3.1 Navigation Bar (Sticky)
- Logo/Brand name "Garageprmd" with Bike icon (left)
- "Hubungi Kami" CTA button (right)
- Transparent background, blur on scroll

### 3.2 Hero Section
- Full viewport height
- Headline: "Perawatan Motor Presisi di Tangan Mechanical Engineer"
- Sub-headline: "Spesialis diagnosa dan perbaikan ringan sepeda motor dengan standar teknik mesin. Pengerjaan teliti, personal, dan berlokasi di private garage."
- Two CTAs: Primary (WhatsApp) + Secondary (See Pricing)
- Trust indicators: "Spesialis Motor", "Diagnosa Data-Driven", "Quick & Precise"
- Subtle background gradient or pattern

### 3.3 Engineer's Edge Section (3 Columns)
- Section title: "The Engineer's Edge"
- Three cards with icons:
  1. **Diagnosa Akurat** (Cpu icon) - Data and measurement-based diagnostics
  2. **Standar Teknik** (Ruler icon) - Factory torque specs for durability
  3. **Konsultasi Privat** (UserCheck icon) - Direct engineer access

### 3.4 Service Menu Section
- Section title: "Layanan Kami"
- Grid of 4 service cards (responsive 1x4 to 4x1)
- Services with Bike, Zap, Wrench, ClipboardCheck icons:
  1. **Precision Tune-Up** - Pembersihan sistem pembakaran, penyetelan katup, kalibrasi sensor injeksi
  2. **Electrical Diagnostics** - Urut kabel, perbaikan sistem pengisian, diagnosa kelistrikan
  3. **Light Mechanical Repair** - Ganti seal, pengereman, servis CVT/Rantai, komponen fast-moving
  4. **Consultation & Engineering Check** - Diagnosa mendalam untuk masalah kompleks
- Each card: Name, description, starting price "Mulai dari RpXXX.XXX"
- **Small Note:** "Kami mengutamakan kualitas pengerjaan satu per satu. Harap membuat janji temu terlebih dahulu."
- Disclaimer: "Harga final ditentukan setelah diagnosa teknis di lokasi"

### 3.5 Private Workshop Experience
- Split layout (text + visual)
- Title: "Quick & Precise Service, Tanpa Keramaian Bengkel"
- Benefits list with checkmarks (6 items):
  - Lokasi private garage — tenang, fokus, tanpa keramaian
  - Spesialis ringan & menengah — quick service tanpa quality compromise
  - Konsultasi langsung 1-on-1 dengan Mechanical Engineer
  - Tidak ada noise dan crowd seperti bengkel motor besar
  - Quality control personal untuk setiap motor
  - Overhead rendah = investasi lebih besar di tools & parts berkualitas
- "By Appointment Only" badge

### 3.6 Booking Process (3 Steps)
- Horizontal stepper on desktop, vertical on mobile
- Step 1: Konsultasi via WA - discuss motorcycle issues
- Step 2: Penjadwalan Slot - arrange schedule by appointment
- Step 3: Diagnosa & Pengerjaan - technical work with precision

### 3.7 Map & Location Section
- Embedded Google Maps iframe
- Address: Jl. Marsekal Surya Dharma No.62
- "Buka di Google Maps" button
- Context about residential location being quiet and focused

### 3.8 Footer
- Brand + tagline focused on motorcycle specialty
- Contact info (WhatsApp, email)
- Hours (Monday-Saturday, 08:00-17:00)
- Copyright

### 3.9 Sticky WhatsApp Button (Mobile)
- Fixed bottom-right position
- Only visible on mobile (<768px)
- Green WhatsApp icon
- Smooth slide-up entrance animation

---

## 4. Interaction Specification

### Navigation
- Smooth scroll to sections on nav link click
- Mobile hamburger menu with slide-in drawer
- Body scroll lock when mobile menu is open

### Buttons
- Hover: Scale up slightly
- Active: Scale down
- WhatsApp FAB: Green with shadow glow

### Cards
- Hover: Subtle border glow with orange tint
- Service cards lift slightly on hover (-translate-y-1)

### Mobile WhatsApp FAB
- Fixed position, always accessible on mobile
- Entrance animation (slide up) after 1.5s on page load
- Visible only on screens < 768px

---

## 5. Technical Implementation

### Framework & Tools
- Next.js 14+ (App Router)
- Tailwind CSS for styling
- Lucide React for icons (Bike, Zap, Wrench, ClipboardCheck, Cpu, Ruler, UserCheck)

### Project Structure
```
garage-web/
├── app/
│   ├── layout.tsx          # SEO metadata, JSON-LD schema, Inter font
│   ├── page.tsx            # Main landing page
│   └── globals.css
├── components/
│   ├── Navbar.tsx           # Sticky nav, a11y improvements
│   ├── HeroSection.tsx      # Hero with ARIA labels
│   ├── EngineersEdge.tsx    # 3-column features
│   ├── ServiceMenu.tsx      # 4 service cards grid
│   ├── PrivateWorkshop.tsx  # Benefits section
│   ├── BookingProcess.tsx   # 3-step flow
│   ├── MapSection.tsx       # Google Maps embed
│   ├── Footer.tsx           # Brand + contact
│   └── StickyWhatsApp.tsx   # Mobile FAB
├── lib/
│   └── utils.ts
├── public/
│   └── favicon.svg
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── next.config.js
```

### WhatsApp Integration
- Click opens WhatsApp with pre-filled message
- Number: To be configured (replace 6281234567890)
- Message: "Halo, saya ingin konsultasi mengenai servis motor [Sebutkan Jenis Motor] saya..."

### SEO Configuration
- **Hosting:** Subdomain `garage.zicozema.my.id`
- **Metadata:** Title `Bengkel Spesialis Motor - Jakarta | Perawatan Presisi & Diagnosa Akurat`
- **JSON-LD:** LocalBusiness schema with motorcycle service catalog
- **Open Graph:** Optimized for social sharing
- **Twitter Cards:** Summary large image support
- **Canonical URL:** https://garage.zicozema.my.id

### Accessibility (a11y)
- Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- ARIA labels on all interactive elements
- Keyboard navigation support (Enter/Space on buttons)
- Focus rings on all interactive elements
- Screen reader status badges
- Passive scroll listeners for performance
- `aria-expanded`, `aria-controls`, `aria-hidden` for mobile menu

### Core Web Vitals Optimization
- Static generation (SSG) for fastest TTFB
- Font `display: "swap"` to prevent FOIT
- Passive event listeners (`{ passive: true }`)
- Minimal JavaScript bundle (~103KB first load)

---

## 6. Content (Indonesian)

### Hero
- Headline: "Perawatan Motor Presisi di Tangan Mechanical Engineer"
- Sub: "Spesialis diagnosa dan perbaikan ringan sepeda motor dengan standar teknik mesin. Pengerjaan teliti, personal, dan berlokasi di private garage."

### Services & Pricing
| Service | Starting Price |
|---------|----------------|
| Precision Tune-Up | Rp 350.000 |
| Electrical Diagnostics | Rp 250.000 |
| Light Mechanical Repair | Rp 200.000 |
| Consultation & Engineering Check | Rp 150.000 |

### Address
- Jl. Marsekal Surya Dharma No.62, Jakarta
- Private garage location - quiet and focused environment

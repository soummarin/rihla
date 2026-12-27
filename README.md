# Rihla Voyages — Premium Travel & Tourism Web Platform

<p align="center">
  <img src="src/assets/hero-travel.jpg" alt="Rihla Voyages Banner" width="100%" style="border-radius: 12px; max-height: 400px; object-fit: cover;" />
</p>

<p align="center">
  <strong>A modern, responsive, and high-conversion frontend platform built for travel agencies, flight bookings, hotel reservations, Umrah & Hajj packages, and visa assistance.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/shadcn%2Fui-Radix_UI-000000?style=for-the-badge&logo=radix-ui&logoColor=white" alt="shadcn/ui" />
  <img src="https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/Responsive-Mobile_First-success?style=for-the-badge" alt="Responsive" />
</p>

<p align="center">
  <strong>Live Preview:</strong> <a href="https://rihla-swart.vercel.app" target="_blank"><strong>https://rihla-swart.vercel.app</strong></a>
</p>

<p align="center">
  <a href="https://rihla-swart.vercel.app" target="_blank">
    <img src="https://img.shields.io/badge/▶_Explore_Live_Site-D4AF37?style=for-the-badge&logoColor=black" alt="Explore Live Site" />
  </a>
</p>

---

## Live Demo

Experience the live application deployed on Vercel:  
 **[https://rihla-swart.vercel.app](https://rihla-swart.vercel.app)**

![Home, flights, hotels and Umrah pages](docs/demo/demo.gif)

The agency and its offers are sample content.

---

## Project Overview

**Rihla Voyages** is a demo frontend web application tailored for modern travel and tourism businesses. Designed with a luxury aesthetic (Navy & Gold palette with subtle geometric patterns), it delivers a fast, frictionless user experience focused on **customer conversion**, **seamless navigation**, and **direct lead generation**.

This project demonstrates professional frontend engineering practices: clean component separation, strict TypeScript types, real-time client-side search and filtering, custom theme tokens, and direct booking flows integrated with WhatsApp and modern interactive forms.

---

## Key Features & Pages

### 1. Homepage (`/`)
* **Hero Section:** High-impact visual landing with prominent call-to-actions.
* **Services Grid:** Overview of all travel agency offerings with smooth hover states and quick navigation.
* **Featured Destinations:** Visual cards showcasing top destinations (Istanbul, Kuala Lumpur, Paris, Marrakech) with starting prices.
* **Client Testimonials:** Social proof section highlighting authentic customer satisfaction.
* **Conversion CTA:** Direct funnel encouraging visitors to start planning their trip.

### 2. Flights & Reservations (`/vols`)
* **Flight Search Engine:** Interactive search bar filtering by departure city, arrival city, date, and passenger count.
* **Popular Routes:** Pre-configured competitive routes with airlines, travel duration, and prices in Algerian Dinar (DZD).
* **Instant Fallback & Custom Quotes:** If a direct route is not found, provides an instant customized quote request.
* **One-Click Reservation:** Connects flight selections directly to WhatsApp with pre-filled booking details.

### 3. Hotels & Accommodations (`/hotels`)
* **Live Search & Filter:** Instant search by hotel name or city combined with a star-rating filter (3★, 4★, 5★).
* **Detailed Hotel Cards:** Displays imagery, location tags, star badges, price per night, and included amenities (Spa, Wi-Fi, Pool, Gym).
* **Zero-Delay Rendering:** Fluid filtering without layout jumps or laggy animations.

### 4. Organized Tours (`/voyages`)
* **Curated Travel Circuits:** Multi-destination packages (Turkey, Malaysia, France, Morocco) with detailed itineraries.
* **Package Highlights:** Group size limits, duration, included flights, hotel classifications, and meal plans.
* **Instant Booking Action:** Direct inquiry trigger carrying tour specifics to the agency booking agent.

### 5. Umrah & Hajj Services (`/umrah`)
* **Tiered Pilgrimage Packages:** Formats tailored to different budgets (Économique, Standard, VIP, Spécial Ramadan).
* **Package Inclusions:** Clear checklists showing visa support, hotel proximity to the Haram, religious guides, and transfers.
* **How It Works (4 Steps):** Visual roadmap explaining registration, document validation, visa issuance, and departure.

### 6. Visa & Document Processing (`/visa`)
* **Country Requirements Guide:** Clear breakdown of visa types, processing times, and required documentation for key destinations (Schengen, Turkey, Saudi Arabia, UAE, Malaysia, Morocco).
* **Interactive Visa Application Form:** Controlled form with instant user feedback via Sonner toast notifications.
* **Direct Channel Support:** Quick toggle between form submission and instant WhatsApp consultation.

### 7. About Us (`/a-propos`)
* **Agency Story & Milestones:** Company background highlighting over 10 years of expertise and 15,000+ satisfied travelers.
* **Core Values & Trust Factors:** Trust, Passion, Expertise, and Quality.
* **Team Showcase:** Key executives and department leaders.

### 8. Contact & Inquiries (`/contact`)
* **Direct Communication Channels:** Phone, Email, WhatsApp Business, Physical Address, and Operating Hours.
* **Embedded Google Maps:** Location preview in Algiers (Didouche Mourad).
* **Interactive Message Form:** Validated contact form with instant submission confirmation.

---

## Tech Stack & Engineering Highlights

| Category | Technologies | Description |
| :--- | :--- | :--- |
| **Framework** | React 18, Vite | Ultra-fast HMR and optimized production build |
| **Language** | TypeScript (Strict Mode) | Full type-safety across components, props, and data models |
| **Styling** | Tailwind CSS 3.4 | Utility-first styling with custom CSS variables & Islamic design motifs |
| **UI Components** | shadcn/ui & Radix UI | Accessible, unstyled UI primitives styled with Tailwind |
| **Icons** | Lucide React | Consistent, lightweight SVG iconography |
| **Notifications** | Sonner | Clean, accessible toast notifications |
| **Routing** | React Router DOM v6 | Client-side routing with automatic `ScrollToTop` restoration |
| **Performance** | Instant Mount Architecture | Zero laggy page-transition pop-ins, optimized for fast loading |
| **Testing** | Vitest | Unit test environment configured |

---

## UX & Performance Optimizations

1. **Instant Page Mounts:** Removed delayed, staggered entrance animations that caused perceived latency between page switches. All critical page elements are immediately visible upon navigation.
2. **Scroll Position Restoration (`ScrollToTop`):** Automatically resets the window scroll position to top whenever navigating between pages, preventing confusing mid-page landing states.
3. **Responsive Mobile-First Navigation:** Features a collapsible mobile drawer menu with seamless hamburger toggle and auto-close on selection.
4. **Persistent WhatsApp Action Button:** Fixed floating action button with accessible labeling and hover interactions for maximum conversion.
5. **Real-time Client-side Filtering:** Instant feedback on hotel and flight searches without page reloads.

---

## Project Directory Structure

```text
rihla/
├── public/                 # Static assets & favicon
├── src/
│   ├── assets/             # Optimized travel photography & hero banners
│   ├── components/         # Reusable UI components
│   │   ├── ui/             # Radix UI / shadcn components (button, input, select, etc.)
│   │   ├── Footer.tsx      # Comprehensive site footer with deep links
│   │   ├── Layout.tsx      # Global app layout (Navbar + Content + Footer + WhatsApp)
│   │   ├── Navbar.tsx      # Responsive desktop & mobile navigation header
│   │   ├── ScrollToTop.tsx # Route change scroll position restoration
│   │   ├── SectionTitle.tsx# Reusable luxury section heading component
│   │   └── WhatsAppButton.tsx # Floating contact button
│   ├── lib/
│   │   ├── reservation.ts  # WhatsApp message builder & booking dispatcher
│   │   └── utils.ts        # Classname merging utility (clsx + tailwind-merge)
│   ├── pages/              # Application views / routes
│   │   ├── About.tsx       # About agency page
│   │   ├── Contact.tsx     # Contact & location page
│   │   ├── Flights.tsx     # Flight search & popular routes
│   │   ├── Hotels.tsx      # Hotel directory & star filtering
│   │   ├── Index.tsx       # Main landing page
│   │   ├── NotFound.tsx    # Styled 404 error page
│   │   ├── Tours.tsx       # Organized vacation packages
│   │   ├── Umrah.tsx       # Umrah & Hajj packages & steps
│   │   └── Visa.tsx        # Visa requirements & submission form
│   ├── App.tsx             # Root router & application providers
│   ├── index.css           # Global tokens, typography & Islamic motifs
│   └── main.tsx            # Application entry point
├── package.json            # Dependencies & scripts
├── tailwind.config.ts      # Custom theme tokens & extensions
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite build settings & aliases
```

---

## Getting Started

### Prerequisites
Make sure you have Node.js (version 18 or higher) installed:
```bash
node -v
npm -v
```

### Installation
1. Clone the repository:
```bash
git clone https://github.com/soummarin/rihla.git
cd rihla
```

2. Install dependencies:
```bash
npm install
```

3. Launch development server:
```bash
npm run dev
```
Open [http://localhost:8080](http://localhost:8080) in your browser for local development, or test the live production build directly at [https://rihla-swart.vercel.app](https://rihla-swart.vercel.app).

### Available Scripts
* `npm run dev` — Starts Vite dev server with Hot Module Replacement (HMR).
* `npm run build` — Bundles production-ready optimized assets into the `dist/` directory.
* `npm run preview` — Locally preview the production build.
* `npm run test` — Runs unit tests using Vitest.
* `npm run lint` — Runs ESLint to check for code quality and standards.

---

## Why This Project Stands Out for Freelance Clients

* **Business-Ready Conversion Architecture:** Designed specifically to turn website visitors into qualified leads through direct WhatsApp reservations and structured forms.
* **Clean Code & Maintainability:** Modular TypeScript structure that can easily be extended or integrated with a headless CMS (Strapi, Sanity), Firebase, or a custom REST/GraphQL backend.
* **Modern Design Standard:** Tailored for the travel industry with custom branding (Navy & Gold luxury styling) and optimal accessibility.
* **Flawless Mobile Experience:** Over 70% of travel bookings originate on mobile devices; this platform is fully responsive and touch-optimized.

---

## Author & Freelance Inquiries

Developed by a **Frontend Developer** specializing in high-performance React & TypeScript applications.

* **Available for freelance projects & contracts**
* **Live Demo:** [https://rihla-swart.vercel.app](https://rihla-swart.vercel.app)
* **Email:** [inassoummar05@gmail.com](mailto:inassoummar05@gmail.com)
* **WhatsApp:** [+213 795 26 08 42](https://wa.me/213795260842)
* **GitHub:** [@your-github](https://github.com/)

---

## License

This project is licensed under the [MIT License](LICENSE).

# Tadesse Asfaw Getahun Garage - Premium Automotive Website

A complete, modern, professional automotive service center website custom-built for **Tadesse Asfaw Getahun Garage**, a full-service automotive workshop providing vehicle maintenance, computer diagnostics, mechanical repair, and servicing for all car makes and models.

---

## 🏎️ Brand & Visual Identity
- **Business Name:** Tadesse Asfaw Getahun Garage
- **Business Category:** Automotive Repair & Maintenance
- **Color Palette:**
  - **Primary:** Deep charcoal (`#111315`)
  - **Secondary:** Pitch black (`#08090A`)
  - **Background:** Off-white (`#F5F5F3`)
  - **Accent:** Metallic silver (`#BFC3C7`)
  - **Highlight:** Racing red (`#D62828`)
- **Typography:**
  - Headings: `Space Grotesk` (Bold modern geometric sans-serif)
  - Body: `Plus Jakarta Sans` / `Inter` (Clean, highly readable typography)

---

## 🛠️ Features & Sections
1. **Sticky Navigation Bar:**
   - Custom automotive shield emblem & brand title
   - Smooth-scrolling links (Home, About Us, Services, Why Choose Us, Our Workshop, Service Process, Contact)
   - Primary "Book an Appointment" action
   - Mobile-responsive sliding hamburger drawer
   - Header emergency phone hotline & WhatsApp quick chat
2. **Hero Section:**
   - Full-width dark automotive workshop backdrop with multi-layer darkening overlay for text readability
   - Headline: *"EXPERT CARE FOR EVERY VEHICLE."*
   - Supporting text: *"From routine maintenance to complex repairs, Tadesse Asfaw Getahun Garage delivers professional automotive solutions to keep you safe, confident, and moving."*
   - Supporting badge: *"Professional Automotive Care. Every Make. Every Model."*
   - Dual CTAs: *"Book Your Service"* & *"Explore Our Services"*
   - Micro-badges for diagnostics, all makes/models, and quality workmanship
3. **About Us Section:**
   - Headline: *"Keeping Your Vehicle at Its Best."*
   - Split-screen layout: Workshop photography on one side, brand commitments on the other
   - Core pillars: Quality workmanship, Professional vehicle care, Reliable repair solutions, Customer satisfaction, Serving all vehicle brands
   - Transparent editable placeholder notice for verified client certifications & dates
4. **Our Services (Complete 12-Service Grid):**
   - Headline: *"Complete Automotive Solutions."*
   - Category filtering (All, Maintenance, Diagnostics, Mechanical, Safety, Electrical, Climate & Cooling)
   - 12 comprehensive services with icons, descriptions, checklists, and service intervals:
     1. General Vehicle Maintenance
     2. Engine Diagnostics
     3. Engine Repair
     4. Transmission Repair and Maintenance
     5. Brake System Inspection and Repair
     6. Electrical System Diagnostics
     7. Suspension and Steering Repair
     8. Oil and Filter Replacement
     9. Cooling System and AC Services
     10. Comprehensive Vehicle Inspection
     11. Battery and Charging System Services
     12. Preventive Maintenance
   - Interactive *"Book Service"* CTA on each card that smoothly scrolls to the booking form and pre-selects that specific service in the dropdown
5. **Why Choose Us?:**
   - Headline: *"Your Car Is in Capable Hands."*
   - 6 core values: Professional Automotive Service, Solutions for All Car Brands, Attention to Detail, Reliable Maintenance, Customer-Focused Service, Commitment to Quality
   - Clean dark-card grid with metallic borders and racing red indicators
6. **Our Workshop Gallery:**
   - Headline: *"Where Professional Care Meets Precision."*
   - Asymmetric masonry grid featuring workshop bays, engine repairs, brake inspections, diagnostics, and undercarriage servicing
   - Interactive **Lightbox Modal** with full-screen view, descriptions, and Next/Previous navigation
   - Labeled image placeholders ready for the client's actual workshop photos
7. **Our Service Process:**
   - Headline: *"Simple. Professional. Reliable."*
   - 4-step workflow:
     - `01` Book Your Appointment
     - `02` Vehicle Inspection
     - `03` Professional Service
     - `04` Final Check & Delivery
   - Horizontal timeline on desktop, vertical timeline on mobile
8. **Contact & Appointment Booking:**
   - Headline: *"Let's Get Your Car Back on the Road."*
   - Responsive appointment booking form with real-time field validation:
     - Full Name, Phone Number, Vehicle Make, Vehicle Model, Year, Service Required, Preferred Date, Time Window, Additional Information
   - **WhatsApp Booking Fallback:** Automatically formats a structured WhatsApp message with all the vehicle and booking parameters and opens WhatsApp directly (`wa.me`)
   - **On-Screen Confirmation Receipt Modal:** Generates unique reference code (`TAG-XXXXXX`) with summary and copy-to-clipboard functionality
   - Direct phone contact, WhatsApp button, official email placeholder, address placeholder, Google Maps embed placeholder, and business hours schedule
9. **Customer Testimonials:**
   - Elegant review carousel with pause-on-hover, next/previous buttons, and dot pagination
   - Clearly identified as structural placeholders awaiting genuine customer feedback
   - Interactive *"Leave a Customer Review"* modal
10. **Footer:**
    - Brand emblem, business mission, quick links, service directory, contact details, business hours, and copyright notice
11. **Floating Action Button:**
    - Sticky WhatsApp floating button on bottom-right for instant messaging from any page position

---

## 💻 Tech Stack
- **Framework:** React 18
- **Tooling & Bundler:** Vite 6
- **Styling:** Tailwind CSS with custom automotive design system tokens
- **Icons:** Lucide React (optimized tree-shaken registry)
- **Deployment Ready:** Clean, single-page production build output in `/dist`

---

## 🚀 Running the Project Locally

### 1. Start Development Server
```bash
npm run dev
```
The development server will launch at `http://localhost:3000`.

### 2. Build for Production
```bash
npm run build
```
Creates an optimized production bundle in the `dist` directory.

### 3. Preview Production Build
```bash
npm run preview
```

---

## ⚙️ Customization Guide
All core brand settings, phone numbers, addresses, social links, and service texts are centralized in:
`src/data/garageData.js`

To update contact information:
1. Open `src/data/garageData.js`
2. Update `GARAGE_INFO.phone`, `GARAGE_INFO.whatsappNumber`, `GARAGE_INFO.address`, and `GARAGE_INFO.hours`
3. Save the file; changes will reflect across the header, booking form, WhatsApp links, and footer.

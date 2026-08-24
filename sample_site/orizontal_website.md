# Horizontal Scrolling Website — Implementation Plan

## For Laxmi Protein Products Pvt. Ltd.

> **Layout & Scrolling Reference**: [Wright's Ferry Mansion](https://www.wrightsferrymansion.org/) — we borrow ONLY the horizontal scroll mechanics, layout structure, interaction patterns, and navigation style.
>
> **All Text, Images, Videos, Colors, Brand Content**: 100% sourced from the existing Laxmi codebase (`src/`, `public/`, `sample_site/assets/`) and the [Laxmi Brochure PDF](file:///home/user1/mount/kssut/Downloads/website1/Laxmi%20Brochure%20-%20Copy.pdf). **Zero content from WFM.**

> **Scope**: Implemented as `sample_site/horizontal.html`. No changes to `src/`.

---

## 1. What We Borrow from Wright's Ferry Mansion (Layout & Mechanics ONLY)

### 1.1 Horizontal Scroll Engine

WFM uses GSAP ScrollTrigger to convert vertical scrolling into horizontal film-strip translation:

```
User scrolls ↕ vertically → Film strip translates ← horizontally
```

**Structure we replicate**:
```
.horizontal-wrapper     (pinned, 100vh, overflow hidden)
  .horizontal-frame     (100vh viewport container)
    .horizontal-film    (flex row, all sections side-by-side, will-change: transform)
      .horizontal-section  (each section = one "panel" in the strip)
```

### 1.2 Navigation Pattern

- **Fixed navbar** with `mix-blend-mode: difference` — text auto-inverts (white on dark, black on light)
- **Slide-in menu panel** from right edge with numbered items and slip-arrow `→` on hover
- **Hamburger button** labeled "Menu" on the right

### 1.3 Section Layout Types (from WFM)

| WFM Pattern | How It Works |
|---|---|
| **Hero Text Panel** | Full-viewport, oversized serif typography, staggered line-by-line fade-in, arrow link at bottom |
| **Full-Bleed Image** | Section filled entirely by one large image with `scale(1.05→1.0)` on scroll |
| **Image Kicker** | Two overlapping images at different parallax speeds + floating decoration element |
| **Centered Heading Block** | Colored eyebrow label + large multi-line serif heading + body text (max-width ~420px) + arrow link |
| **Dark Textured Section** | Background texture image with overlay, light-colored text |
| **List View** | Table-style rows with index numbers, large serif names, slip-arrow hover |
| **CTA Panel** | Large bold heading + action links on dark background |
| **Horizontal Footer** | Footer laid out horizontally inside the film strip |

### 1.4 Interaction Systems (from WFM)

| System | Behavior |
|---|---|
| `data-fade-in-wrapper` / `data-fade-in-element` | Elements fade in + translateY(40→0) when section enters viewport during horizontal scroll |
| `data-scale-image` | Full-bleed images scale from 1.15→1.0 as they scroll past |
| `data-parallax-element` + `speed-modifier` | Inner images translate at fractional speeds (0.2x to 0.8x) relative to scroll, with optional `lag` smoothing |
| Arrow link hover | Letter-spacing increases, arrow circle scales up, wrapper translates right |
| List view hover | Slip-arrow `→` slides in from left, text gets letter-spacing bump |
| Dynamic image modal | Click any image → lightbox overlay with close button |

---

## 2. Color Palette (From Current Laxmi Codebase ONLY)

All colors from [`src/index.css`](file:///home/user1/Documents/test/website1/src/index.css):

```css
--color-primary:       #C62828;     /* Deep Red */
--color-primary-dark:  #8E0000;     /* Dark Red */
--color-primary-light: #E53935;     /* Light Red */
--color-secondary:     #FF8F00;     /* Orange */
--color-gold:          #FBC02D;     /* Gold */
--color-turmeric:      #FF8F00;     /* Turmeric Orange */
--color-cream:         #F5F5DC;     /* Cream (main bg) */
--color-sand:          #EBE5C5;     /* Sand */
--color-earth:         #795548;     /* Earth Brown */
--color-charcoal:      #1C1917;     /* Charcoal (dark bg) */
```

### Usage Mapping

| Role | Color |
|---|---|
| Main background | `--color-cream` |
| Dark section backgrounds | `--color-charcoal` |
| Hero text | White on charcoal |
| Headings on light bg | `--color-charcoal` |
| Eyebrow labels | `--color-secondary` (orange) or `--color-gold` |
| Accent highlights | `--color-gold` |
| CTA buttons | `--color-gold` bg, `--color-charcoal` text |
| Dark section CTA buttons | `--color-primary` bg, white text |
| Arrow link circle | `--color-gold` |
| Section borders | `--color-sand` |
| Navbar text | White (auto-inverted via `mix-blend-mode: difference`) |

---

## 3. Content Sources — All From Laxmi Codebase & Brochure

### 3.1 Brand Facts (from Brochure + `src/data.ts` + `sample_site/index.html`)

| Fact | Source |
|---|---|
| Founded 1959 by Late Shri Shanabhai Darubhai Patel | Brochure Page 2, [`About.tsx`](file:///home/user1/Documents/test/website1/src/pages/About.tsx) |
| Started as Mahalaxmi Pulse Mills → Saraswati Pulse Mills → 4th generation | Brochure Page 2, `sample_site/index.html` |
| 60,000 MT annual processing capacity | Brochure Page 2 |
| 6 cutting-edge processing plants in Vasad, Gujarat | Brochure Page 2 |
| 1,500+ distributors, 35,000+ retailers | Brochure Page 2 |
| 50+ product variants across 13+ categories | [`data.ts`](file:///home/user1/Documents/test/website1/src/data.ts) stats |
| 2048-camera optical Sortex sorting | Brochure Page 4, [`Quality.tsx`](file:///home/user1/Documents/test/website1/src/pages/Quality.tsx) |
| 100% rooftop solar power plant | Brochure Page 4 |
| Exports to USA, Canada, UK, Middle East, East Africa, Australia, Japan | Brochure Page 2 |
| FDA, HACCP, ISO 9001:2015, ISO 22000:2018, FSSAI, AGMARK certifications | Brochure Page 4, `sample_site/index.html` |
| Tagline: "Dana Dana Swaad Ka Khazana" | Brochure, `sample_site/index.html` |
| Mission: "To satisfy the food chain with wholesome dried pulse products..." | Brochure Page 2 |
| 5 White Label Pillars: Customization, Quality Assurance, Pack Size, Flexibility, Global Reach | Brochure Page 3 |
| Contact: Krunal +91 98250 45898, Vrushil +91 80008 09898, Nishit +91 99789 18298 | Brochure Page 5 |
| Address: Approach Road, Vasad — 388 306, Dist. Anand, Gujarat | [`Home.tsx`](file:///home/user1/Documents/test/website1/src/pages/Home.tsx) |
| Toll-Free: 1800 572 4546, Corporate: +91 98250 45598, Email: info@toordal.com | `Home.tsx` |

### 3.2 Product Data (from `src/data.ts`)

13 product categories including:
- Toor Dal (Oily, Unpolished, Plain, Whole)
- Moong Dal (Split, Whole)
- Chana Dal
- Masoor Dal
- Urad Dal (Split, Whole)
- Specialty: Rajma, Kabuli Chana, Mix Dal, Jowar

### 3.3 9-Stage Processing Pipeline (from `src/data.ts` → `qualitySteps`)

```
01. Planting → 02. Harvesting → 03. Pre-Cleaning → 04. Drying & Cooling
→ 05. De-husking → 06. Splitting & Grading → 07. Sorting (Sortex 2048)
→ 08. Polishing → 09. Hygienic Packaging
```

### 3.4 Testimonials (from `src/data.ts`)

- Rameshbhai Patel — Patel Wholesale Distributors, Anand
- Priyaben Shah — Shah Provision Stores, Vadodara
- Manishbhai Desai — Desai Food Industries, Surat
- Chef Rajesh Nair — Nair Hospitality Group, Pune

---

## 4. Media Assets (All From Existing Codebase)

### 4.1 From `sample_site/assets/`

| File | Size | Planned Section |
|---|---|---|
| [`brochure-radial-platter.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/brochure-radial-platter.jpg) | 518KB | **Sec 2**: Full-bleed hero image (product platter showcase) |
| [`sortex-facility.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/sortex-facility.jpg) | 653KB | **Sec 3**: Primary image kicker (factory interior) |
| [`brochure-factory-interior.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/brochure-factory-interior.jpg) | 409KB | **Sec 3**: Secondary parallax image |
| [`heritage-milling.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/heritage-milling.jpg) | 462KB | **Sec 4**: Heritage text companion image |
| [`brochure-founder-patel.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/brochure-founder-patel.jpg) | 48KB | **Sec 6**: Founder portrait in dark heritage section |
| [`brochure-chickpea-field.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/brochure-chickpea-field.jpg) | 152KB | **Sec 6**: Dark section background texture |
| [`brochure-farmer-harvest.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/brochure-farmer-harvest.jpg) | 194KB | **Sec 6**: Parallax decoration image |
| [`brochure-solar-aerial.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/brochure-solar-aerial.jpg) | 299KB | **Sec 7**: Factory solar panel parallax image |
| [`brochure-products-grid.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/brochure-products-grid.jpg) | 342KB | **Sec 7**: Products decoration parallax |
| [`brochure-moong-sack.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/brochure-moong-sack.jpg) | 307KB | **Sec 5**: Product collection background |
| [`brochure-flatlay-pulses.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/brochure-flatlay-pulses.jpg) | 615KB | **Sec 8**: Quality/certifications background |
| [`nobg-product-01.png`](file:///home/user1/Documents/test/website1/sample_site/assets/nobg-product-01.png) | 194KB | Product showcase (transparent bg) |
| [`nobg-product-02.png`](file:///home/user1/Documents/test/website1/sample_site/assets/nobg-product-02.png) | 501KB | Product showcase |
| [`nobg-product-03.png`](file:///home/user1/Documents/test/website1/sample_site/assets/nobg-product-03.png) | 204KB | Product showcase |
| [`nobg-product-04.png`](file:///home/user1/Documents/test/website1/sample_site/assets/nobg-product-04.png) | 160KB | Product showcase |
| [`hero-cover.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/hero-cover.jpg) | 653KB | Alternative hero panel image |
| [`quality-seal.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/quality-seal.jpg) | 82KB | Quality section badge |
| [`product-range.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/product-range.jpg) | 127KB | Product collection section |
| [`brochure-page-1.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/brochure-page-1.jpg) to `brochure-page-5.jpg` | ~6MB total | Brochure viewer modal pages |
| [`laxmi-graphic-01.jpg`](file:///home/user1/Documents/test/website1/sample_site/assets/laxmi-graphic-01.jpg), [`laxmi-graphic-02.png`](file:///home/user1/Documents/test/website1/sample_site/assets/laxmi-graphic-02.png), [`laxmi-graphic-03.png`](file:///home/user1/Documents/test/website1/sample_site/assets/laxmi-graphic-03.png) | ~1.5MB | Floating decoration / parallax decoration elements |

### 4.2 From `public/`

| File | Usage |
|---|---|
| [`hero-video-new.mp4`](file:///home/user1/Documents/test/website1/public/hero-video-new.mp4) (2.8MB) | Optional hero section background video loop |
| [`hero-video-2.mp4`](file:///home/user1/Documents/test/website1/public/hero-video-2.mp4) (6.5MB) | Optional secondary video loop |
| [`laxmi-prefooter-bg.jpg`](file:///home/user1/Documents/test/website1/public/laxmi-prefooter-bg.jpg) (121KB) | CTA/footer background texture |
| [`why-india-trusts-bg.jpg`](file:///home/user1/Documents/test/website1/public/why-india-trusts-bg.jpg) (204KB) | Heritage section texture |

### 4.3 External Brand URLs (from `src/data.ts`)

| URL | Usage |
|---|---|
| `toordal.com/.../Logo-part-1.png` | Navbar Laxmi logo |
| `toordal.com/.../tagline.png` | Tagline image |
| `toordal.com/.../daily-feast-blue_500-2.png` | Daily Feast brand logo |
| `toordal.com/.../icon-nutritious.png`, `icon-versatile.png`, `icon-sustainable.png`, `icon-affordable.png` | Brand pillar icons |
| `toordal.com/.../PLANTING-A.png`, `HARVESTING-A.png`, `PROCESSING-A.png`, `PACKAGING-A.png` | 4-stage processing images |
| `toordal.com/.../Agmark.png`, `APEDA.png`, `FIEO.png`, `GCCI.png` | Certification logos |
| `toordal.com/.../oily-min.jpg`, `plain-min.jpg`, `chanadal-min.jpg`, etc. | Product photos |

---

## 5. Horizontal Film Strip — Section-by-Section Plan

### Overview

```
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ HORIZONTAL FILM (scrolls ← as user scrolls ↕)                                          │
│                                                                                         │
│ [1] Hero      → [2] Platter   → [3] Factory    → [4] Heritage   → [5] Products         │
│ Typography      Full-Bleed       Image Kicker      Text Block       Collection List     │
│                 Image            + Parallax                                              │
│                                                                                         │
│ → [6] 65+ Years  → [7] Milling    → [8] Quality  → [9] Contact  → [10] Footer          │
│   Dark Section     Tour Gallery     Certs Grid      CTA Panel      Horizontal           │
└─────────────────────────────────────────────────────────────────────────────────────────┘
```

---

### Section 1: Hero Typography Panel

**Layout borrowed from**: WFM `.horizontal-section.home-hero` (oversized serif text, staggered line fade-in)

**Background**: Solid `--color-charcoal` (#1C1917)

**Content** (from existing codebase):
```
Line 1: "Discover"              (italic serif, white)
Line 2: "Premium Vasad"         (serif, gold shimmer)
Line 3: "Purity"                (bold italic serif, white)
Line 4: "since 1959."           (serif, white/80)
```

Each line fades in sequentially with `data-fade-in-element` stagger (0.12s delay per line).

**Subheading** (from `About.tsx` line 71 + brochure):
> *"Laxmi Protein Products Pvt. Ltd. traces its roots to 1959, when Late Shri Shanabhai Darubhai Patel founded Shri Mahalaxmi Pulse Mills in Vasad, Gujarat. From a humble hand mill to 60,000 MT annual capacity across 6 cutting-edge plants — Dana Dana Swaad Ka Khazana."*

**Arrow Link**: "Explore our heritage →" (gold circle, smooth scroll to Section 4)

**Typography**: `font-size: clamp(32px, 9.75vmin, 100px)` matching WFM hero sizing  
**Fonts**: Playfair Display (headings) + DM Sans (body) — from [`src/index.css`](file:///home/user1/Documents/test/website1/src/index.css)

---

### Section 2: Full-Bleed Product Showcase Image

**Layout borrowed from**: WFM `.horizontal-section.full-bleed`

**Image**: `assets/brochure-radial-platter.jpg` — the Laxmi product platter with multiple dal varieties arranged radially  
**Alt text**: "Laxmi Premium Pulse Products — Radial Platter Display"

**Behavior**: `data-scale-image` — zooms from `scale(1.15)` to `scale(1.0)` as section scrolls past, creating a cinematic reveal effect.

**Section width**: Auto-sized to image aspect ratio, minimum `80vw`.

---

### Section 3: Factory Image Kicker (Dual Parallax + Decoration)

**Layout borrowed from**: WFM `.horizontal-section.home-image-kicker`

**Primary Image**: `assets/sortex-facility.jpg` (Vasad Sortex facility interior)
- Framed with `2vw` padding inside a pattern-block container
- Parallax speed modifier: `0.2`, lag: `false`
- Left 50% block: Solid `--color-gold` (#FBC02D)
- Right 50% block: `assets/brochure-flatlay-pulses.jpg` as tile pattern

**Secondary Image**: `assets/brochure-factory-interior.jpg` (factory machines)
- Parallax speed modifier: `0.33`, lag: `true`
- Positioned offset right and below the primary

**Floating Decoration**: `assets/laxmi-graphic-02.png` or `laxmi-graphic-03.png` (Laxmi brand graphic)
- Parallax speed modifier: `0.5`
- Partially transparent, floating diagonally

---

### Section 4: Heritage Text Block — "Timeless Vasad Milling"

**Layout borrowed from**: WFM `.horizontal-section.hero-kicker-text-wrapper` (centered heading block)

**Eyebrow**: "Our Heritage" — color: `--color-secondary` (#FF8F00)

**Heading** (large multi-line serif, charcoal):
```
Timeless
Vasad
Milling
```

**Body** (from `About.tsx` line 71–78, max-width 420px):
> *"Laxmi Protein Products Pvt. Ltd. traces its roots to 1959, when Late Shri Shanabhai Darubhai Patel founded Shri Mahalaxmi Pulse Mills in Vasad, Gujarat. Starting from a humble hand mill, the company has grown steadily over six and a half decades into a modern, fully automated pulse-processing organization. A landmark milestone came in 2011 with the commissioning of a fully automated Toor Dal plant at Vasad."*

**Arrow Link**: "About our heritage →" (charcoal text, gold circle hover)

**Adjacent Decoration Image**: `assets/heritage-milling.jpg`
- Parallax speed: `0.4`

**Floating Element**: `assets/laxmi-graphic-01.jpg` — Laxmi brand ornament, parallax speed: `0.5`

---

### Section 5: Product Collection List

**Layout borrowed from**: WFM `.horizontal-section.home-collection` (centered heading + table list)

**Eyebrow**: "Browse the range of" — color: `--color-gold` (#FBC02D)

**Heading** (large serif, alt-chars style):
```
the Laxmi
Daily Feast
Product
Portfolio
```

**Body** (from `Home.tsx` line 299–301):
> *"Carefully processed Laxmi Daily Feast dals for everyday kitchens, professional food businesses and bulk buyers. Covering over 50 product variants across 13 categories."*

**Arrow Link**: "View full portfolio →"

**List View Items** (from `data.ts` product categories — table-style with slip-arrow hover):

```
00  →  All Products
01  →  Toor Dal — Super Premium, Unpolished, Prorich
02  →  Moong Dal — Split Yellow, Whole Green
03  →  Chana Dal — Bengal Gram Split
04  →  Masoor Dal — Red Lentil Split
05  →  Urad Dal — Split & Whole Black Gram
06  →  Rajma & Kabuli Chana
07  →  Mix Dal & Jowar
```

Each row has: index number | slip-arrow `→` + large serif product name | hover letter-spacing animation

---

### Section 6: "65+ Years of Heritage" (Dark Textured Section)

**Layout borrowed from**: WFM `.horizontal-section._300-years-of-history`

**Background**: `assets/brochure-chickpea-field.jpg` darkened with overlay + `--color-charcoal` gradient

**Eyebrow**: "Founder Legacy" — color: `--color-gold`

**Heading** (cream text, large serif):
```
65+ Years of
Heritage
```

**Body** (from `sample_site/index.html` line 586–598, cream text at 65% opacity):
> *"Established by the late Shri Shanabhai Darubhai Patel in 1959, Laxmi Toor Dal's journey began modestly with the founding of Mahalaxmi Pulse Mills. Today we serve 1,500+ distributors and 35,000+ retailers across India and 7 continents. Our mission: To satisfy the food chain with wholesome dried pulse products, produced to a high quality with a specific focus on market and customer demand."*

**Arrow Link**: "Founder story →" (cream text, gold circle)

**Adjacent Image**: `assets/brochure-founder-patel.jpg` (founder portrait) or `assets/brochure-farmer-harvest.jpg`
- Parallax speed: `0.2`, lag: `false`

---

### Section 7: Milling Tour — "Explore the Facility"

**Layout borrowed from**: WFM `.horizontal-section.explore-the-mansion` (full-bleed + dual parallax decoration + text block)

**Primary Full-Bleed Image**: `assets/sortex-facility.jpg` — scale-on-scroll (`data-scale-image`)

**Decoration Image 1**: `assets/brochure-solar-aerial.jpg` (rooftop solar plant)
- Parallax speed: `0.4`

**Decoration Image 2**: `assets/brochure-products-grid.jpg` (packaged products lineup)
- Parallax speed: `0.8`, lag: `true`

**Text Block**:

**Eyebrow**: "Processing Excellence" — color: `--color-turmeric` (#FF8F00)

**Heading**:
```
Explore the
Facility
```

**Body** (from `sample_site/index.html` line 884–888 + brochure Page 4):
> *"At Laxmi, quality is not just a promise; it is our commitment to excellence. For over 60 years in Vasad, our specialized milling preserves natural protein, vitamins, and authentic taste. Our facility houses 2048-camera Sortex optical color sorting, automated de-stoners, multi-stage screen separators, and hygienic BOPP packaging — all powered by 100% rooftop solar energy."*

**Arrow Link**: "Milling technology →"

---

### Section 8: Quality & Certifications

**Layout borrowed from**: WFM centered-heading style section

**Background**: `--color-cream` with subtle `assets/brochure-factory-interior.jpg` at 10% opacity

**Eyebrow**: "Trust & Purity" — color: `--color-primary` (#C62828)

**Heading**:
```
Certified
Quality
```

**Body** (from `Quality.tsx` line 53–54):
> *"Our 7-step quality control process ensures every grain of Laxmi Toor Dal meets international standards for cleanliness, taste, and nutrition."*

**Certification Badges** (from `sample_site/index.html` line 1060–1081):
- FDA — U.S. Registered
- HACCP — Food Safety Certified
- ISO 9001:2015 — Quality Management
- ISO 22000:2018 — Food Safety System
- FSSAI & AGMARK — Govt of India Grade-1

**Certification Logo Images** (from `data.ts` line 76–97):
- `toordal.com/.../Agmark.png`
- `toordal.com/.../APEDA.png`
- `toordal.com/.../FIEO.png`
- `toordal.com/.../GCCI.png`

---

### Section 9: Contact CTA Panel

**Layout borrowed from**: WFM CTA section (large bold heading + arrow links on dark bg)

**Background**: `--color-charcoal` with `public/laxmi-prefooter-bg.jpg` at 15% opacity

**Heading** (large serif, cream/gold):
```
Let's build
something
together
```

**Contact Cards** (from `Home.tsx` line 846–851):
- 📞 Domestic (Toll-Free): **1800 572 4546**
- 📞 International / Corporate: **+91 98250 45598**
- ✉️ Email: **info@toordal.com**
- 📍 Approach Road, Vasad — 388 306, Dist. Anand, Gujarat

**Additional Contacts** (from Brochure Page 5):
- Krunal: +91 98250 45898
- Vrushil: +91 80008 09898
- Nishit: +91 99789 18298

**Action Buttons**:
- "Send Wholesale Enquiry →" — bg: `--color-gold`, text: `--color-charcoal`
- "WhatsApp Direct →" — bg: `#25D366`, text: white → links to `wa.me/919825045598`

---

### Section 10: Horizontal Footer

**Layout borrowed from**: WFM horizontal footer inside the film strip

**List-view Links** (large serif, numbered, slip-arrow hover):
```
01  →  Home
02  →  Products Portfolio
03  →  Quality & Process
04  →  About Heritage
05  →  Gallery
06  →  Contact & Enquiry
```

**Bottom Information**:
- **Laxmi Protein Products Pvt. Ltd.**
- Approach Road, Vasad — 388 306, Dist. Anand, Gujarat
- Certified: FDA, HACCP, ISO 9001:2015, ISO 22000:2018, FSSAI, AGMARK
- © 2026 All rights reserved.
- "← Main Website" link back to `index.html`

---

## 6. Technical Implementation

### 6.1 Dependencies (CDN, no build step)

```html
<!-- GSAP + ScrollTrigger -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>

<!-- Tailwind CSS v4 -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- Google Fonts (from src/index.css) -->
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..800;1,400..800&family=DM+Sans:wght@300..700&family=Cinzel:wght@400..700&display=swap" rel="stylesheet">
```

### 6.2 Core Horizontal Scroll Setup

```javascript
gsap.registerPlugin(ScrollTrigger);

const film = document.querySelector('.horizontal-film');

// Main horizontal scroll tween
const horizontalTween = gsap.to(film, {
  x: () => -(film.scrollWidth - window.innerWidth),
  ease: 'none',
  scrollTrigger: {
    trigger: '.horizontal-wrapper',
    pin: true,
    scrub: 1,
    end: () => `+=${film.scrollWidth}`,
    invalidateOnRefresh: true,
  }
});
```

### 6.3 Parallax System (Nested Inside Horizontal Scroll)

```javascript
document.querySelectorAll('[data-parallax-element-wrapper]').forEach(wrapper => {
  const el = wrapper.querySelector('[data-parallax-element]');
  const speed = parseFloat(wrapper.dataset.parallaxElementSpeedModifier || '0.3');
  const lag = wrapper.dataset.parallaxLag === 'true';

  gsap.to(el, {
    x: () => -ScrollTrigger.maxScroll(window) * speed * 0.1,
    ease: lag ? 'power2.out' : 'none',
    scrollTrigger: {
      trigger: wrapper,
      scrub: lag ? 0.8 : 0.3,
      containerAnimation: horizontalTween,  // KEY: linked to horizontal scroll
    }
  });
});
```

### 6.4 Fade-In-On-Scroll (Linked to Horizontal Progress)

```javascript
document.querySelectorAll('[data-fade-in-wrapper]').forEach(wrapper => {
  const elements = wrapper.querySelectorAll('[data-fade-in-element]');
  gsap.from(elements, {
    opacity: 0, y: 40,
    stagger: 0.12,
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: wrapper,
      start: 'left 80%',
      containerAnimation: horizontalTween,
    }
  });
});
```

### 6.5 Image Scale-On-Scroll

```javascript
document.querySelectorAll('[data-scale-image]').forEach(img => {
  gsap.from(img, {
    scale: 1.15,
    ease: 'none',
    scrollTrigger: {
      trigger: img.closest('[data-scale-image-wrapper]'),
      scrub: 1,
      containerAnimation: horizontalTween,
    }
  });
});
```

### 6.6 Navbar CSS (mix-blend-mode: difference)

```css
.main-nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  mix-blend-mode: difference;
  color: white;
  padding: 24px clamp(24px, 4vw, 48px);
}
```

### 6.7 Responsive Fallback (≤991px → Vertical Scroll)

```javascript
ScrollTrigger.matchMedia({
  "(min-width: 992px)": () => {
    // Initialize horizontal scroll + all nested ScrollTriggers
  },
  "(max-width: 991px)": () => {
    // Sections stack vertically, standard scroll behavior
  }
});
```

```css
@media (max-width: 991px) {
  .horizontal-film {
    flex-direction: column;
    width: 100% !important;
  }
  .horizontal-section {
    width: 100% !important;
    min-height: auto;
  }
}
```

---

## 7. Implementation Phases

### Phase 1: Scaffold & Engine (~1 hour)
1. Create `sample_site/horizontal.html`
2. HTML shell with CDN deps, CSS custom properties, font imports
3. Build `.horizontal-wrapper` → `.horizontal-frame` → `.horizontal-film` structure
4. Implement GSAP horizontal scroll engine
5. Fixed navbar with `mix-blend-mode: difference` + Laxmi logo
6. Slide-in menu panel (numbered links)
7. Responsive vertical fallback

### Phase 2: Hero + Image Sections (~45 min)
1. Section 1 — Hero typography with staggered fade-in
2. Section 2 — Full-bleed platter image with scale-on-scroll
3. Section 3 — Factory image kicker with dual parallax

### Phase 3: Content Sections (~1 hour)
1. Section 4 — Heritage centered heading block
2. Section 5 — Product collection list view
3. Section 6 — "65+ Years" dark textured section
4. Section 7 — Milling tour with full-bleed + parallax images
5. Section 8 — Quality certifications grid

### Phase 4: CTA, Footer & Polish (~45 min)
1. Section 9 — Contact CTA panel
2. Section 10 — Horizontal footer
3. Page loader animation
4. Dynamic image modal (lightbox)
5. Performance: `will-change`, lazy loading, image `srcset`
6. Mobile/tablet QA

---

## 8. Key Notes

> [!IMPORTANT]
> **ALL CONTENT IS LAXMI-ONLY**. Every heading, paragraph, image, video, logo, contact detail, product name, stat, and testimonial comes exclusively from the existing codebase files (`src/data.ts`, `src/pages/*.tsx`, `sample_site/assets/`, `public/`) and the Laxmi Brochure PDF. Zero content from Wright's Ferry Mansion.

> [!IMPORTANT]
> WFM is referenced **purely for layout mechanics**: the horizontal scroll engine, parallax system, fade-in animations, navbar blend mode, section layout types, and interaction micro-patterns.

> [!TIP]
> The GSAP `containerAnimation` parameter is critical — all nested ScrollTriggers (parallax, fade-in, scale) must reference the main horizontal scroll tween so they fire based on horizontal progress, not vertical scroll position.

> [!WARNING]
> `mix-blend-mode: difference` means the navbar must use `color: white`. The blend mode auto-inverts it to black on cream backgrounds and keeps it white on charcoal sections. Do NOT add manual color-toggling logic.

> [!NOTE]
> No new images or media files need to be created or downloaded. Everything maps to existing assets in `sample_site/assets/`, `public/`, and external CDN URLs already referenced in `src/data.ts`.

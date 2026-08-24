# Sample Site Execution & Architecture Plan
**Laxmi Dals — Graphic Showcase & Interactive Purity Experience**

## 1. Overview & Core Directives
This document specifies the architectural design and implementation roadmap for `sample_site`, an isolated sub-website built directly inside the `/sample_site` folder. Based on `Laxmi Brochure - Copy.pdf`, this site prioritizes visual impact, high-definition graphics, 3D paper-cut product cards, interactive pulse grain physics, and the official **Orangy-Creamy** brand color palette (`#C62828` red, `#FF8F00` turmeric orange, `#FBC02D` gold, `#FDFBF7` cream).

---

## 2. Structural Architecture & File Isolation
The subfolder `sample_site/` is completely isolated from the primary React codebase:

```
website1/
├── sample_site/
│   ├── index.html           # Main standalone application
│   ├── PLAN.md              # Architectural & Execution Plan copy
│   ├── README.md            # Directory sitemap & guide
│   └── assets/              # Extracted & optimized high-res brochure images & product cutouts
│       ├── hero-cover.jpg
│       ├── heritage-milling.jpg
│       ├── sortex-facility.jpg
│       ├── nobg-product-01.png
│       ├── nobg-product-02.png
│       ├── nobg-product-03.png
│       └── nobg-product-04.png
```

---

## 3. Visual Features & Experience Design

### A. 3D Paper-Cut Popout Product Showcase
- **Background-Removed Product Cutouts**: 4 signature Laxmi Dals products (`nobg-product-01.png` to `04.png`) featuring transparent background cutouts.
- **3D Paper-Cut Separation**: On hover, the product pouch pops forward (`translateZ(80px) scale(1.15)`) with deep drop shadows while the trust badge elevates further forward (`translateZ(105px)`).

### B. Interactive Floating Pulse Grains
- **Mouse Attraction & Physics**: Multi-colored floating vector dal grains (golden toor dal, red vasad dal, green moong, turmeric yellow, black urad) float dynamically across the page and react to mouse movements with magnetic attraction and rotational physics.

### C. Orangy-Creamy Palette Integration
- **Brand Palette Mirroring**: Rich Vasad Red (`#8E0000` / `#C62828`), Turmeric Gold (`#FF8F00`), Cream Ivory (`#FDFBF7`), and Soft Sand (`#EBE5C5`).

---

## 4. Sitemap Link Integration
- In `src/components/Footer.tsx`, under **Quick Links**, integrated:
  ```html
  <a href="/sample_site/index.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-gold hover:text-white transition-colors font-semibold">
    <span>🌟 Brochure Sample Site</span>
    <span className="text-[10px] bg-gold/20 text-gold border border-gold/40 px-1.5 py-0.5 rounded font-bold uppercase">New</span>
  </a>
  ```

---

## 5. Visual References & Codrops Interaction Blueprints
- **Horizontal Parallax Hero Slideshow**: Inspired by [Codrops Horizontal Parallax Gallery (2D/DOM Version)](https://tympanus.net/Tutorials/HorizontalParallaxGallery/index2.html) featuring 4 full-width multi-layer slides with counter-parallax inner image masks and staggered typography transitions.
- **Smooth Draggable Product Grid (Palmer Style)**: Reference [Codrops Palmer Draggable Grid](https://tympanus.net/Tutorials/PalmerDraggableGrid/) (`https://github.com/joffreysp/draggable-grid`) for future multi-column draggable inertial product showcase layouts.

---

## 6. Build & Execution Checklist
- [x] Process 4 background-removed product pouch PNG cutouts.
- [x] Implement 3D Paper-Cut popout card interactions with zoom hiding description on hover.
- [x] Integrate Codrops-inspired Horizontal Parallax Hero Slideshow (4 core slides).
- [x] Simplify Navbar to 4 clean section hubs.
- [x] Incorporate all 5 pages of `Laxmi Brochure - Copy.pdf` (Founder legacy, 60k MT capacity, solar plant, export map, interactive brochure reader).
- [x] Verify static compilation with `npm run build`.

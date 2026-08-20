import { useState, useEffect } from 'react'
import type { NavigateFn } from '../types'
import { products, testimonials, stats, qualitySteps, brandAssets, processingStages, certifications } from '../data'
import ScrollReveal from '../components/ScrollReveal'
import DiagonalSvgBackground from '../components/DiagonalSvgBackground'

interface HomeProps {
  navigate: NavigateFn
}

export default function Home({ navigate }: HomeProps) {
  return (
    <>
      <HeroSection navigate={navigate} />
      <ScrollReveal><TrustBar /></ScrollReveal>
      <ScrollReveal><PillarsSection navigate={navigate} /></ScrollReveal>
      <ScrollReveal><FeaturedProducts navigate={navigate} /></ScrollReveal>
      <ScrollReveal><AboutSection navigate={navigate} /></ScrollReveal>
      <ScrollReveal><ProcessingStagesSection /></ScrollReveal>
      <ScrollReveal><QualityProcess /></ScrollReveal>
      <ScrollReveal><CertificationsSection /></ScrollReveal>
      <ScrollReveal><WhyChooseUs /></ScrollReveal>
      <ScrollReveal><BulkCTA navigate={navigate} /></ScrollReveal>
      <ScrollReveal><TestimonialsSection /></ScrollReveal>
      <ScrollReveal><ContactTeaser navigate={navigate} /></ScrollReveal>
    </>
  )
}

// ─── Hero Slides Data ─────────────────────────────────────────────────────────

const heroSlides = [
  {
    id: 'oily-toor-dal',
    title: 'Laxmi Super Premium Toor Dal',
    subtitle: 'Vasad Famous — Naturally Oily Polished',
    tag: '⭐ Vasad\'s No.1 Authentic Brand',
    desc: 'Sourced from rich golden harvests of Vasad, Gujarat. Naturally processed with pure sesame oil for authentic aroma, rich taste, and 100% purity.',
    bgImage: 'https://toordal.com/wp-content/uploads/2017/08/oily-min.jpg',
    productPhoto: 'https://images.unsplash.com/photo-1612708056732-9e5bc0016178?w=600&h=420&fit=crop&auto=format',
    badge: '✨ #1 Bestseller',
    productId: 'ldf-super-premium-toor-dal-oily',
    specs: ['De-husked & Split', 'Natural Oil Polished', '12 Months Shelf Life'],
  },
  {
    id: 'unpolished-toor-dal',
    title: 'Daily Feast Unpolished Toor Dal',
    subtitle: 'Pure & Natural — Intact Dietary Fibre',
    tag: '🌿 Zero Added Oil or Water',
    desc: 'Processed without added oil or water to keep natural dietary fibre intact. Fast-cooking, wholesome, and nutritious for every Indian home.',
    bgImage: 'https://toordal.com/wp-content/uploads/2017/08/plain-min.jpg',
    productPhoto: 'https://images.unsplash.com/photo-1590517136325-5ddc364fc36f?w=600&h=420&fit=crop&auto=format',
    badge: '🌱 100% Unpolished',
    productId: 'ldf-unpolished-toor-dal',
    specs: ['High Fibre Content', 'No Artificial Polish', 'Quick Cooking'],
  },
  {
    id: 'vasad-facility',
    title: 'Vasad Automated Sortex Facility',
    subtitle: 'From Harvest to Hygienic BOPP Packaging',
    tag: '⚡ 65+ Years Milling Heritage',
    desc: 'Equipped with 2048-camera optical Sortex colour sorting machines and automated weighing to ensure every grain of Laxmi Toor Dal meets stringent purity standards.',
    bgImage: 'https://toordal.com/wp-content/uploads/2017/03/toor-dal-300x198.jpg',
    productPhoto: 'https://toordal.com/wp-content/uploads/2017/01/PROCESSING-A.png',
    badge: '🏭 Vasad Milling Plant',
    productId: 'prorich-toor-dal-oily',
    specs: ['Sortex Optical Sorted', 'AGMARK Quality Assured', 'BOPP Airtight Pack'],
  },
]

// ─── Hero Component with omproduce.com Curved Bottom & SVG Geometric Accents ───

function HeroSection({ navigate }: { navigate: NavigateFn }) {
  const SLIDE_DURATION = 5000
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [progress, setProgress] = useState(0)
  const slide = heroSlides[currentSlideIndex]

  // Auto-advance slides with sleek continuous progress bar
  useEffect(() => {
    if (!isAutoPlaying) {
      setProgress(0)
      return
    }
    const startTime = Date.now()
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const currentProgress = Math.min((elapsed / SLIDE_DURATION) * 100, 100)
      setProgress(currentProgress)
      if (elapsed >= SLIDE_DURATION) {
        setCurrentSlideIndex((prev) => (prev + 1) % heroSlides.length)
        setProgress(0)
      }
    }, 30)

    return () => clearInterval(interval)
  }, [isAutoPlaying, currentSlideIndex])

  const nextSlide = () => {
    setIsAutoPlaying(false)
    setProgress(0)
    setCurrentSlideIndex((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setIsAutoPlaying(false)
    setProgress(0)
    setCurrentSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  return (
    <section
      className="relative min-h-[85vh] lg:min-h-[620px] lg:max-h-[820px] py-16 lg:py-24 flex items-center overflow-hidden bg-primary-dark rounded-b-[40px] lg:rounded-b-[56px] shadow-2xl z-20"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Dynamic Geometric SVG Background Overlay from User Spec */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-30">
        <DiagonalSvgBackground accentColor="rgba(251, 192, 45, 0.25)" />
      </div>
      {/* Animated Background Slideshow */}
      {heroSlides.map((item, idx) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-all duration-1000 ease-out ${
            idx === currentSlideIndex
              ? 'opacity-35 scale-100 z-0'
              : 'opacity-0 scale-105 z-[-1]'
          }`}
        >
          <img
            src={item.bgImage}
            alt={item.id}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Radial Reddish Gradient Overlays matching inner page hero styling */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/85 to-primary-dark/50 z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-transparent to-primary-dark/60 z-10" />

      {/* Decorative Gold Glow Orbs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-gold/20 rounded-full blur-3xl pointer-events-none z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-gold/15 rounded-full blur-3xl pointer-events-none z-10 animate-float-delayed" />

      {/* Hero Main Content Grid */}
      <div className="relative z-20 max-w-[1280px] mx-auto px-5 lg:px-10 pt-20 lg:pt-24 pb-8 lg:pb-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Heading & Taglines — SLIDE IN FROM LEFT */}
          <div key={`left-${slide.id}`} className="lg:col-span-7 animate-slide-in-left">
            {/* Animated Tagline Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/12 backdrop-blur-md border border-gold/40 text-gold text-xs sm:text-sm font-bold tracking-wider uppercase mb-5 shadow-md">
              <span className="w-2.5 h-2.5 rounded-full bg-gold animate-ping" />
              <span>{slide.tag}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[56px] text-white font-bold leading-[1.12] mb-5">
              Good Food Begins With <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-cream to-white">
                {slide.title}
              </span>
            </h1>

            <p className="text-white/85 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 max-w-xl transition-all duration-500">
              {slide.desc}
            </p>

            {/* Action Buttons with High-Contrast Gold Theme */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <button
                onClick={() => navigate('products')}
                className="px-6 py-3.5 bg-gold text-charcoal font-bold text-sm rounded-xl hover:bg-turmeric shadow-lg hover:shadow-gold/30 transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-2"
              >
                <span>Explore All Products</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
              
              <button
                onClick={() => navigate('contact')}
                className="px-6 py-3.5 bg-white/12 backdrop-blur-md text-white font-semibold text-sm rounded-xl border border-white/30 hover:bg-white/25 transition-all duration-200 hover:-translate-y-0.5"
              >
                Bulk Order Enquiry
              </button>
            </div>

            {/* Trust Metrics Pill */}
            <div className="pt-4 border-t border-white/15 grid grid-cols-3 gap-3 max-w-lg">
              <div>
                <p className="font-serif text-xl lg:text-2xl font-bold text-gold">1959</p>
                <p className="text-[11px] text-white/60 font-medium">Legacy Since</p>
              </div>
              <div>
                <p className="font-serif text-xl lg:text-2xl font-bold text-gold">100%</p>
                <p className="text-[11px] text-white/60 font-medium">Vasad Processed</p>
              </div>
              <div>
                <p className="font-serif text-xl lg:text-2xl font-bold text-gold">50K+ MT</p>
                <p className="text-[11px] text-white/60 font-medium">Annual Capacity</p>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Bouncy Showcase Card */}
          <div className="lg:col-span-5 relative flex flex-col items-center gap-4">
            
            {/* Bouncy Floating Interactive Card — SLIDE IN FROM LEFT */}
            <div key={`card-${slide.id}`} className="relative w-full max-w-md h-[340px] flex flex-col justify-between bg-black/30 backdrop-blur-xl border border-white/20 rounded-3xl p-4 sm:p-5 shadow-2xl animate-float animate-slide-in-left">
              
              {/* Badge */}
              <div className="absolute top-3.5 right-3.5 z-10 px-3 py-1 rounded-full bg-gold text-charcoal font-bold text-[11px] shadow-md">
                {slide.badge}
              </div>

              {/* Toor Dal Product Photo Container */}
              <div className="relative rounded-2xl overflow-hidden h-44 bg-primary-dark/60 mb-3 border border-white/20 group shrink-0">
                <img
                  src={slide.productPhoto}
                  alt={slide.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/95 via-primary-dark/30 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 text-white">
                  <p className="text-[10px] font-semibold text-gold uppercase tracking-wider truncate">{slide.subtitle}</p>
                  <p className="font-serif text-base font-semibold leading-snug truncate">{slide.title}</p>
                </div>
              </div>

              {/* Specs Pills */}
              <div className="flex flex-wrap gap-1.5 mb-3 h-7 overflow-hidden">
                {slide.specs.map((spec) => (
                  <span
                    key={spec}
                    className="px-2.5 py-0.5 bg-white/15 backdrop-blur-sm text-white/90 rounded-md text-[11px] font-medium border border-white/10 shrink-0"
                  >
                    ✓ {spec}
                  </span>
                ))}
              </div>

              {/* Quick View Button */}
              <button
                onClick={() => navigate('products')}
                className="w-full py-2.5 bg-white text-charcoal hover:bg-gold font-bold text-xs rounded-xl transition-colors duration-200 flex items-center justify-center gap-1.5 shadow-md shrink-0"
              >
                <span>View Toor Dal Specifications</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Slideshow Controls Directly Below Bouncy Showcase Card */}
            <div className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-2.5 flex items-center justify-between gap-3 shadow-lg">
              
              {/* Slide Selector Thumbnails */}
              <div className="flex items-center gap-2">
                {heroSlides.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setIsAutoPlaying(false)
                      setCurrentSlideIndex(idx)
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all duration-300 text-xs ${
                      idx === currentSlideIndex
                        ? 'bg-white/25 text-white font-bold border border-white/30 shadow-xs'
                        : 'bg-white/5 hover:bg-white/15 text-white/60 font-medium'
                    }`}
                  >
                    <span className={`font-serif text-[11px] ${idx === currentSlideIndex ? 'text-gold' : 'text-white/40'}`}>
                      0{idx + 1}
                    </span>
                    <span className="hidden sm:inline text-[11px] max-w-[80px] truncate">
                      {item.title.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>

              {/* Prev / Next Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={prevSlide}
                  aria-label="Previous Slide"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-gold hover:text-charcoal flex items-center justify-center transition-all text-white shadow-xs"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={nextSlide}
                  aria-label="Next Slide"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-gold hover:text-charcoal flex items-center justify-center transition-all text-white shadow-xs"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Sleek Slide Progress Bar directly below card controls */}
            <div className="w-full max-w-md h-1.5 bg-white/15 rounded-full overflow-hidden border border-white/10 shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-gold via-turmeric to-gold transition-all duration-75 ease-linear shadow-[0_0_10px_rgba(215,169,61,0.9)] rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

// ─── Trust Bar ───────────────────────────────────────────────────────────────

const trustItems = [
  { icon: <ShieldIcon />, title: 'Quality Assured', desc: 'Every batch checked for consistency' },
  { icon: <CleanIcon />, title: 'Hygienically Processed', desc: 'Clean facility, food-grade packaging' },
  { icon: <GrainTrustIcon />, title: 'Carefully Selected', desc: 'Sourced from trusted growers' },
  { icon: <TruckIcon />, title: 'Bulk & Retail Supply', desc: 'From 500g packs to 50kg sacks' },
]

function TrustBar() {
  return (
    <section className="relative bg-gradient-to-r from-primary-dark via-primary to-primary-dark border-y border-gold/30 text-white py-8 overflow-hidden shadow-lg">
      {/* Subtle Background Vector Grid */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D7A93D_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      
      <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {trustItems.map(({ icon, title, desc }) => (
            <div key={title} className="flex items-start gap-4 group">
              <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0 text-gold shadow-md group-hover:scale-110 group-hover:border-gold/60 transition-all duration-300">
                {icon}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white group-hover:text-gold transition-colors">{title}</h3>
                <p className="text-xs text-white/70 mt-0.5 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── 3 Key Pillars (omproduce.com Style 3-Card Trust Layout) ─────────────────────

const brandPillars = [
  {
    badge: '🌿 100% Unpolished',
    title: 'Pure & Natural Processing',
    desc: 'Daily Feast Unpolished Toor Dal is processed without added oil or water, keeping natural dietary fiber, authentic taste, and wholesome nutrition intact.',
    icon: <LeafIcon />,
    linkText: 'Explore Unpolished Dal',
  },
  {
    badge: '⭐ Vasad Signature',
    title: 'Naturally Oil Polished',
    desc: 'Laxmi Super Premium Toor Dal is cured with pure edible sesame oil using Vasad\'s time-honoured technique for rich aroma, golden shine, and extended shelf life.',
    icon: <CleanIcon />,
    linkText: 'Explore Oily Toor Dal',
  },
  {
    badge: '⚡ Sortex Technology',
    title: 'Automated 2048-Camera Sortex',
    desc: 'Every batch undergoes optical color sorting and automated weighing in hygienic BOPP packaging at our Vasad milling plant to guarantee 100% grain purity.',
    icon: <FactoryIcon />,
    linkText: 'Learn About Process',
  },
]

function PillarsSection({ navigate }: { navigate: NavigateFn }) {
  return (
    <section className="relative py-12 lg:py-16 bg-cream overflow-hidden">
      {/* Background SVG Pattern */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <DiagonalSvgBackground accentColor="rgba(198, 40, 40, 0.15)" />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
        <div className="text-center mb-12 animate-fade-in-up">
          <SectionLabel center>Our Core Promises</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-5xl font-semibold text-charcoal">
            Why India Trusts Laxmi Toor Dal
          </h2>
          <p className="text-charcoal/65 max-w-xl mx-auto text-sm mt-3 leading-relaxed">
            Delivering authentic taste, uncompromised purity, and 65+ years of Vasad milling heritage to every kitchen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {brandPillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className={`group relative bg-white/95 backdrop-blur-md rounded-3xl p-7 lg:p-8 border border-sand/80 shadow-md hover:shadow-2xl hover:border-gold/60 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between animate-fade-in-up-delay-${idx + 1}`}
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 text-charcoal font-bold text-xs mb-5 border border-gold/30">
                  {pillar.badge}
                </div>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                  {pillar.icon}
                </div>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-3 group-hover:text-primary transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal/65 leading-relaxed mb-6">
                  {pillar.desc}
                </p>
              </div>

              <button
                onClick={() => navigate('products')}
                className="w-full py-3 bg-cream hover:bg-gold text-charcoal font-semibold text-xs rounded-xl border border-sand transition-all duration-200 flex items-center justify-center gap-2 shadow-xs group-hover:border-gold"
              >
                <span>{pillar.linkText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Featured Products ────────────────────────────────────────────────────────

function FeaturedProducts({ navigate }: { navigate: NavigateFn }) {
  // Show exactly 4 featured products
  const featured = products.filter((p) => p.featured).slice(0, 4)

  return (
    <section className="relative py-12 lg:py-16 bg-cream overflow-hidden">
      {/* Decorative Ambient Background Orbs */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none animate-float-delayed" />

      <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
        <div className="animate-fade-in-up">
          <SectionLabel>Laxmi Daily Feast</SectionLabel>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
            <h2 className="font-serif text-4xl lg:text-5xl text-charcoal font-semibold max-w-sm leading-tight">
              Our Everyday Essentials
            </h2>
            <p className="text-charcoal/65 max-w-sm text-sm leading-relaxed lg:text-right">
              Carefully processed Laxmi Daily Feast dals for everyday kitchens, professional food businesses and bulk buyers.
            </p>
          </div>
        </div>

        {/* 4 Cards Grid: 1 col on mobile, 2x2 on tablet (sm), 4 in a single row on desktop (lg) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, index) => (
            <div
              key={product.id}
              className={`animate-fade-in-up-delay-${(index % 3) + 1}`}
            >
              <ProductCard
                product={product}
                onClick={() => navigate('products', product.id)}
              />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center animate-fade-in-up-delay-3">
          <button
            onClick={() => navigate('products')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-gold hover:text-charcoal shadow-lg hover:shadow-gold/30 transition-all duration-300 hover:-translate-y-0.5"
          >
            <span>View All 29+ Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}

interface ProductCardProps {
  product: (typeof products)[0]
  onClick: () => void
}

function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden border border-sand/80 shadow-md hover:shadow-2xl hover:border-gold/60 transition-all duration-300 hover:-translate-y-2 cursor-pointer flex flex-col justify-between h-full"
      onClick={onClick}
    >
      <div>
        <div className="overflow-hidden h-48 bg-sand relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-3 left-3 bg-primary-dark/95 backdrop-blur-md text-gold text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-gold/40 shadow-sm">
            {product.category}
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <h3 className="font-serif text-lg font-semibold text-charcoal mb-2 leading-snug group-hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
          <p className="text-xs text-charcoal/65 leading-relaxed mb-3 line-clamp-2">{product.description}</p>
          <div className="flex flex-wrap gap-1 mb-3">
            {product.packSizes.map((size) => (
              <span
                key={size}
                className="text-[10px] font-medium text-charcoal/70 bg-cream border border-sand px-2 py-0.5 rounded-md"
              >
                {size}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="p-4 sm:p-5 pt-0">
        <button
          className="w-full py-2.5 bg-primary text-white text-xs sm:text-sm font-semibold rounded-xl group-hover:bg-gold group-hover:text-charcoal transition-all duration-300 shadow-xs flex items-center justify-center gap-1.5"
          onClick={(e) => { e.stopPropagation(); onClick() }}
        >
          <span>View Details</span>
          <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  )
}

// ─── About Section ────────────────────────────────────────────────────────────

function AboutSection({ navigate }: { navigate: NavigateFn }) {
  return (
    <section className="relative py-12 lg:py-16 bg-gradient-to-b from-cream via-sand/50 to-cream overflow-hidden border-t border-sand/60">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative animate-fade-in-up">
            {/* Multi-layer Decorative Frame */}
            <div className="relative rounded-2xl overflow-hidden h-[400px] lg:h-[500px] bg-sand border-2 border-gold/40 shadow-2xl group">
              <img
                src="https://toordal.com/wp-content/uploads/2017/08/plain-min.jpg"
                alt="Laxmi Dals processing facility"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
            </div>

            {/* Glowing Badge */}
            <div className="absolute -bottom-5 -right-5 bg-gradient-to-br from-gold via-turmeric to-gold text-charcoal rounded-2xl p-5 shadow-2xl hidden lg:block border border-white/40 animate-pulse-slow">
              <p className="font-serif text-3xl font-bold">65+</p>
              <p className="text-xs font-bold mt-0.5 uppercase tracking-wide">Years of Vasad Trust</p>
            </div>
          </div>

          <div className="animate-fade-in-up-delay-1">
            <SectionLabel>Our Story</SectionLabel>
            <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-charcoal leading-tight mb-6">
              Rooted in Quality. Built for Trust.
            </h2>
            <p className="text-charcoal/65 leading-relaxed mb-4">
              Founded in 1959 by Late Shri Shanabhai Darubhai Patel as Shri Mahalaxmi Pulse Mills in Vasad, Gujarat, Laxmi Protein Products Pvt. Ltd. has grown from a humble hand mill into a fully automated, modern pulse-processing organization over six decades.
            </p>
            <p className="text-charcoal/65 leading-relaxed mb-8">
              The Laxmi Daily Feast range covers over 50 product variants across 13 categories — from premium Toor Dal to Super Foods — supplied to homes, retailers and bulk buyers across India and internationally.
            </p>

            <div className="grid grid-cols-2 gap-5 mb-8">
              {stats.map(({ value, label }) => (
                <div key={label} className="bg-white/80 backdrop-blur-md rounded-xl p-5 border border-primary/15 hover:border-gold/50 hover:shadow-md transition-all">
                  <p className="font-serif text-3xl font-bold text-primary">{value}</p>
                  <p className="text-xs font-medium text-charcoal/60 mt-1">{label}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate('about')}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all shadow-md hover:shadow-lg"
            >
              Discover Our Full Story
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── 4 Processing Stages (from toordal.com) ──────────────────────────────────

function ProcessingStagesSection() {
  return (
    <section className="relative py-12 lg:py-16 bg-sand/60 border-y border-sand/80 overflow-hidden">
      {/* Decorative Vector Wave Accent */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-60" />

      <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
        <div className="text-center mb-14 animate-fade-in-up">
          <SectionLabel center>Processing Journey</SectionLabel>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-charcoal">
            The 4 Stages of Excellence
          </h2>
          <p className="text-charcoal/60 max-w-xl mx-auto text-sm mt-3 leading-relaxed">
            From the fertile fields of India to our high-tech Vasad processing facility and your dining table.
          </p>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processingStages.map((stage, idx) => (
            <div
              key={stage.stage}
              className={`group relative z-10 bg-white/95 backdrop-blur-md rounded-2xl p-6 border border-sand/80 hover:border-gold/60 transition-all duration-300 hover:-translate-y-2 shadow-md hover:shadow-xl flex flex-col justify-between animate-fade-in-up-delay-${(idx % 3) + 1}`}
            >
              <div className="absolute top-4 right-4 text-xs font-serif font-bold text-gold bg-gold/10 px-2 py-0.5 rounded-full border border-gold/20">
                0{idx + 1}
              </div>
              <div>
                <div className="w-20 h-20 mx-auto mb-5 p-2.5 bg-cream rounded-2xl shadow-xs flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-sand">
                  <img
                    src={stage.image}
                    alt={stage.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="block text-[11px] font-bold text-gold uppercase tracking-widest text-center mb-1">
                  {stage.stage}
                </span>
                <h3 className="font-serif text-lg font-semibold text-charcoal text-center mb-2">
                  {stage.title}
                </h3>
                <p className="text-xs text-charcoal/60 text-center leading-relaxed">
                  {stage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Quality Process ──────────────────────────────────────────────────────────

function QualityProcess() {
  return (
    <section className="relative py-12 lg:py-16 bg-gradient-to-b from-cream via-sand/40 to-cream overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
        <div className="text-center mb-14 animate-fade-in-up">
          <SectionLabel center>Our Process</SectionLabel>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-charcoal">
            From Pulse to Pack
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {qualitySteps.map((step, idx) => (
            <div
              key={step.step}
              className={`group relative bg-white/90 backdrop-blur-md border border-sand/80 rounded-2xl p-7 shadow-xs hover:shadow-lg hover:border-gold/50 transition-all duration-300 hover:-translate-y-1 animate-fade-in-up-delay-${(idx % 3) + 1}`}
            >
              <div className="flex items-start gap-4">
                <span className="font-serif text-3xl font-bold text-charcoal bg-gold/20 text-gold px-3.5 py-1.5 rounded-xl border border-gold/30 shrink-0 group-hover:bg-gold group-hover:text-charcoal transition-colors">
                  {step.step}
                </span>
                <div>
                  <h3 className="font-semibold text-charcoal text-base mb-2 group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-charcoal/60 leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Government & Export Certifications ─────────────────────────────────────

function CertificationsSection() {
  return (
    <section className="relative py-10 lg:py-12 bg-sand/60 border-b border-sand">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
        <div className="text-center mb-10 animate-fade-in-up">
          <SectionLabel center>Quality & Exports</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-charcoal">
            Certified & Affiliated Quality
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, idx) => (
            <div
              key={cert.name}
              className={`group bg-white/95 backdrop-blur-md rounded-2xl p-5 border border-sand/80 shadow-xs flex flex-col items-center text-center hover:border-gold hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up-delay-${(idx % 3) + 1}`}
            >
              <div className="h-16 w-full flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="max-h-full max-w-[120px] object-contain"
                />
              </div>
              <h3 className="text-xs font-bold text-charcoal mb-1 group-hover:text-primary transition-colors">{cert.name}</h3>
              <p className="text-[11px] text-charcoal/55 leading-relaxed">{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Why Choose Us ────────────────────────────────────────────────────────────

const features = [
  { icon: <LeafIcon />, title: 'Carefully Selected', desc: 'Quality raw pulses sourced with attention to consistency and origin.' },
  { icon: <FactoryIcon />, title: 'Modern Processing', desc: 'Efficient processing and grading for consistent product quality batch after batch.' },
  { icon: <PackageIcon />, title: 'Hygienic Packaging', desc: 'Clean, food-grade packaging handled with care for extended shelf life.' },
  { icon: <ShieldCheckIcon />, title: 'Consistent Quality', desc: 'Rigorous quality checks ensure every packet meets our standards.' },
  { icon: <TruckIcon />, title: 'Flexible Supply', desc: 'Retail, wholesale and bulk supply tailored to your requirements.' },
  { icon: <HeadsetIcon />, title: 'Customer Focus', desc: 'Responsive service and support for distributors, retailers and bulk buyers.' },
]

function WhyChooseUs() {
  return (
    <section className="relative py-12 lg:py-16 bg-gradient-to-b from-primary-dark via-primary to-primary-dark text-white overflow-hidden">
      {/* Background Vector Orbs */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-gold/15 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      
      <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
        <div className="text-center mb-14 animate-fade-in-up">
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Why Laxmi Dals</p>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-white">
            What Sets Us Apart
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon, title, desc }, idx) => (
            <div
              key={title}
              className={`group bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-7 hover:bg-white/15 hover:border-gold/50 transition-all duration-300 hover:-translate-y-1.5 shadow-lg animate-fade-in-up-delay-${(idx % 3) + 1}`}
            >
              <div className="w-11 h-11 rounded-xl bg-gold/20 border border-gold/30 flex items-center justify-center text-gold mb-5 shadow-md group-hover:scale-110 group-hover:bg-gold group-hover:text-charcoal transition-all duration-300">
                {icon}
              </div>
              <h3 className="font-semibold text-white text-base mb-2 group-hover:text-gold transition-colors">{title}</h3>
              <p className="text-xs sm:text-sm text-white/65 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Bulk CTA ─────────────────────────────────────────────────────────────────

function BulkCTA({ navigate }: { navigate: NavigateFn }) {
  return (
    <section className="relative py-12 lg:py-16 bg-cream overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
        <div className="relative rounded-3xl bg-gradient-to-r from-primary-dark via-primary to-primary-dark overflow-hidden border border-gold/30 shadow-2xl p-8 lg:p-14 text-white">
          {/* Dynamic SVG Diagonal Overlay Accent */}
          <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
            <DiagonalSvgBackground accentColor="rgba(251, 192, 45, 0.3)" />
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 animate-fade-in-up">
            <div>
              <span className="inline-block text-gold text-xs font-bold uppercase tracking-wider mb-2">Wholesale & Distributor Supply</span>
              <h2 className="font-serif text-3xl lg:text-5xl font-bold text-white mb-3 leading-tight">
                Looking for Laxmi Toor Dal in Bulk?
              </h2>
              <p className="text-white/80 max-w-xl leading-relaxed text-sm lg:text-base">
                Talk to our Vasad sales team about wholesale, distributor partnerships, export quotes, and bulk supply. Guaranteed quality, competitive pricing, and reliable delivery.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3.5 shrink-0 w-full sm:w-auto">
              <button
                onClick={() => navigate('contact')}
                className="px-8 py-4 bg-gold text-charcoal font-bold rounded-2xl hover:bg-turmeric transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shadow-xl text-sm"
              >
                Send Wholesale Enquiry
              </button>
              <a
                href="https://wa.me/919825045598"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-[#25D366] text-white font-bold rounded-2xl hover:opacity-95 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap flex items-center gap-2 justify-center shadow-xl text-sm"
              >
                <WhatsAppSmall />
                WhatsApp Direct Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

function TestimonialsSection() {
  return (
    <section className="py-12 lg:py-16 bg-sand/40 border-t border-sand">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
        <div className="text-center mb-14">
          <SectionLabel center>Testimonials</SectionLabel>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-charcoal">
            Trusted by Our Customers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-sm flex flex-col border border-sand/70 hover:border-gold/50 transition-all">
              <div className="text-gold mb-4 flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4" />
                ))}
              </div>
              <blockquote className="text-sm text-charcoal/70 leading-relaxed flex-1 mb-5">
                "{t.quote}"
              </blockquote>
              <div className="border-t border-sand/80 pt-4">
                <p className="font-semibold text-charcoal text-sm">{t.name}</p>
                <p className="text-xs text-secondary mt-0.5">{t.company}</p>
                <p className="text-xs text-charcoal/45 mt-0.5">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Contact Teaser ───────────────────────────────────────────────────────────

function ContactTeaser({ navigate }: { navigate: NavigateFn }) {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <SectionLabel>Get In Touch</SectionLabel>
            <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-charcoal leading-tight mb-5">
              Let's Talk
            </h2>
            <p className="text-charcoal/60 leading-relaxed mb-8 max-w-md">
              Whether you are looking for retail packs, wholesale pricing, distributor partnerships or bulk supply — our team is ready to help.
            </p>

            <div className="space-y-5">
              {[
                { icon: <PhoneIconSm />, label: 'Domestic (Toll-Free)', value: '1800 572 4546' },
                { icon: <PhoneIconSm />, label: 'International / Corporate', value: '+91 98250 45598' },
                { icon: <MailIconSm />, label: 'Email', value: 'info@toordal.com' },
                { icon: <LocationIconSm />, label: 'Address', value: 'Approach Road, Vasad — 388 306, Dist. Anand, Gujarat' },
              ].map(({ icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-primary/8 flex items-center justify-center text-primary shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide">{label}</p>
                    <p className="text-sm font-medium text-charcoal mt-0.5">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <QuickEnquiryForm />
        </div>
      </div>
    </section>
  )
}

function QuickEnquiryForm() {
  const [form, setForm] = useState({ name: '', phone: '', product: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="bg-primary/5 border border-primary/15 rounded-2xl p-10 flex flex-col items-center justify-center text-center min-h-[340px]">
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
          <CheckCircleIcon className="w-7 h-7" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-charcoal mb-2">Thank You!</h3>
        <p className="text-charcoal/60 text-sm max-w-xs">
          Our team will contact you shortly.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-cream rounded-2xl p-7 space-y-4">
      <h3 className="font-serif text-xl font-semibold text-charcoal">Quick Enquiry</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="home-name" className="block text-xs font-semibold text-charcoal/55 uppercase tracking-wide mb-1.5">Full Name</label>
          <input
            id="home-name"
            type="text"
            required
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-3 text-sm bg-white border border-sand rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-colors"
          />
        </div>
        <div>
          <label htmlFor="home-phone" className="block text-xs font-semibold text-charcoal/55 uppercase tracking-wide mb-1.5">Phone</label>
          <input
            id="home-phone"
            type="tel"
            required
            placeholder="+91 XXXXX XXXXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-4 py-3 text-sm bg-white border border-sand rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-colors"
          />
        </div>
      </div>
      <div>
        <label htmlFor="home-product" className="block text-xs font-semibold text-charcoal/55 uppercase tracking-wide mb-1.5">Interested In</label>
        <select
          id="home-product"
          value={form.product}
          onChange={(e) => setForm({ ...form, product: e.target.value })}
          className="w-full px-4 py-3 text-sm bg-white border border-sand rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-colors"
        >
          <option value="">Select a product</option>
          {products.map((p) => (
            <option key={p.id} value={p.name}>{p.name}</option>
          ))}
          <option value="bulk">Bulk / Wholesale</option>
          <option value="other">Other Enquiry</option>
        </select>
      </div>
      <div>
        <label htmlFor="home-message" className="block text-xs font-semibold text-charcoal/55 uppercase tracking-wide mb-1.5">Message</label>
        <textarea
          id="home-message"
          rows={3}
          placeholder="Tell us about your requirement..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-3 text-sm bg-white border border-sand rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-colors resize-none"
        />
      </div>
      <button
        type="submit"
        className="w-full py-3.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors"
      >
        Submit Enquiry
      </button>
    </form>
  )
}

// ─── Shared / Utility components ──────────────────────────────────────────────

function SectionLabel({ children, center }: { children: React.ReactNode; center?: boolean }) {
  return (
    <p className={`text-xs font-semibold text-secondary tracking-[0.2em] uppercase mb-3 ${center ? 'text-center' : ''}`}>
      {children}
    </p>
  )
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  )
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  )
}

function CleanIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    </svg>
  )
}

function GrainTrustIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <ellipse cx="12" cy="12" rx="5" ry="8" />
      <path strokeLinecap="round" d="M12 4c0 0-3 3-3 8s3 8 3 8" />
      <path strokeLinecap="round" d="M12 4c0 0 3 3 3 8s-3 8-3 8" />
    </svg>
  )
}

function TruckIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
    </svg>
  )
}

function LeafIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 017.107 9.894A8.964 8.964 0 0112 15a8.964 8.964 0 01-7.5-2.106A7.5 7.5 0 0112 3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18" />
    </svg>
  )
}

function FactoryIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
  )
}

function PackageIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  )
}

function ShieldCheckIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  )
}

function HeadsetIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
    </svg>
  )
}

function PhoneIconSm() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.338c0-1.07.897-1.988 1.966-1.988H6.75c.553 0 1.048.37 1.218.896l1.094 3.283a1.25 1.25 0 01-.287 1.286L7.5 11.09c1.047 2.02 2.758 3.73 4.793 4.793l1.273-1.275a1.25 1.25 0 011.286-.287l3.283 1.094c.527.176.896.666.896 1.218v2.534c0 1.069-.918 1.966-1.988 1.966C8.316 21.133 2.867 15.684 2.25 6.338z" />
    </svg>
  )
}

function MailIconSm() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  )
}

function LocationIconSm() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  )
}

function WhatsAppSmall() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

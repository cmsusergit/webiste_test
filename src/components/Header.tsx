import { useState, useEffect } from 'react'
import type { Page, NavigateFn } from '../types'
import { brandAssets } from '../data'
import { translations, type Language } from '../translations'

interface HeaderProps {
  currentPage: Page
  navigate: NavigateFn
  lang: Language
  setLang: (lang: Language) => void
}

export default function Header({ currentPage, navigate, lang, setLang }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const t = translations[lang]

  const navLinks: { label: string; page: Page }[] = [
    { label: t.home, page: 'home' },
    { label: t.about, page: 'about' },
    { label: t.products, page: 'products' },
    { label: t.quality, page: 'quality' },
    { label: t.gallery, page: 'gallery' },
    { label: t.contact, page: 'contact' },
  ]

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleNav = (page: Page) => {
    navigate(page)
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isLight = scrolled || currentPage !== 'home'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isLight
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-sand'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 lg:px-10 h-[76px] flex items-center justify-between gap-6">
        {/* Logo & Brand Title */}
        <button onClick={() => handleNav('home')} className="flex items-center gap-3.5 shrink-0 group text-left">
          <div className="h-12 lg:h-14 px-3 py-1.5 bg-white rounded-xl border border-sand shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform">
            <img
              src={brandAssets.logo}
              alt="Laxmi Toor Dal Logo"
              className="h-full w-auto object-contain"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-2xl lg:text-3xl font-bold font-serif leading-none tracking-wide ${isLight ? 'text-charcoal' : 'text-white'}`}>
                LAXMI
              </span>
              <span className="px-2 py-0.5 bg-gold text-charcoal text-[11px] font-bold rounded-md tracking-wider uppercase shadow-2xs">
                Toor Dal
              </span>
            </div>
            <p className="text-gold font-semibold text-xs lg:text-sm tracking-wider mt-0.5">
              {t.brandSubtitle}
            </p>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1.5">
          {navLinks.map(({ label, page }) => {
            const isActive = currentPage === page
            return (
              <button
                key={page}
                onClick={() => handleNav(page)}
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                  isActive
                    ? isLight
                      ? 'text-primary bg-primary/10 shadow-2xs border border-primary/15'
                      : 'text-white bg-white/25 backdrop-blur-md border border-white/30 shadow-xs'
                    : isLight
                    ? 'text-charcoal/80 hover:text-primary hover:bg-primary/5 font-medium'
                    : 'text-white/85 hover:text-white hover:bg-white/15 font-medium'
                }`}
              >
                {label}
              </button>
            )
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Language Switcher Control (EN / GUJ) */}
          <div
            className={`flex items-center p-0.5 rounded-xl border transition-all ${
              isLight
                ? 'bg-sand/80 border-sand text-charcoal shadow-2xs'
                : 'bg-white/10 border-white/20 text-white'
            }`}
          >
            <button
              onClick={() => setLang('en')}
              title="English (Default)"
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                lang === 'en'
                  ? 'bg-primary text-white shadow-2xs'
                  : 'hover:bg-white/30 opacity-70 hover:opacity-100'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('gu')}
              title="ગુજરાતી (Gujarati)"
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                lang === 'gu'
                  ? 'bg-primary text-white shadow-2xs'
                  : 'hover:bg-white/30 opacity-70 hover:opacity-100'
              }`}
            >
              ગુજ
            </button>
          </div>

          <a
            href="https://wa.me/919825045598"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className={`hidden sm:flex w-9 h-9 items-center justify-center rounded-full transition-colors ${
              isLight
                ? 'text-[#25D366] hover:bg-[#25D366]/10'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            <WhatsAppIcon className="w-[18px] h-[18px]" />
          </a>
          <button
            onClick={() => handleNav('contact')}
            className="hidden lg:block px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors"
          >
            {t.enquireNow}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isLight ? 'text-charcoal hover:bg-sand' : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-[500px]' : 'max-h-0'
        }`}
      >
        <div className="bg-white border-t border-sand px-5 py-4">
          <nav className="flex flex-col gap-1 mb-4">
            {navLinks.map(({ label, page }) => (
              <button
                key={page}
                onClick={() => handleNav(page)}
                className={`w-full text-left px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  currentPage === page
                    ? 'text-primary bg-primary/8'
                    : 'text-charcoal hover:text-primary hover:bg-primary/5'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
          <div className="flex gap-3 pt-3 border-t border-sand">
            <button
              onClick={() => handleNav('contact')}
              className="flex-1 py-3 bg-primary text-white text-sm font-semibold rounded-lg"
            >
              Enquire Now
            </button>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 bg-[#25D366] text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

function GrainIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <ellipse cx="12" cy="12" rx="5" ry="8" />
      <path strokeLinecap="round" d="M12 4C12 4 9 7 9 12s3 8 3 8" />
      <path strokeLinecap="round" d="M12 4c0 0 3 3 3 8s-3 8-3 8" />
    </svg>
  )
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h11" />
    </svg>
  )
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  )
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  )
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.338c0-1.07.897-1.988 1.966-1.988H6.75c.553 0 1.048.37 1.218.896l1.094 3.283a1.25 1.25 0 01-.287 1.286L7.5 11.09c1.047 2.02 2.758 3.73 4.793 4.793l1.273-1.275a1.25 1.25 0 011.286-.287l3.283 1.094c.527.176.896.666.896 1.218v2.534c0 1.069-.918 1.966-1.988 1.966C8.316 21.133 2.867 15.684 2.25 6.338z" />
    </svg>
  )
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91A2.25 2.25 0 012.25 6.993V6.75" />
    </svg>
  )
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  )
}

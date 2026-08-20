export default function SocialBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-primary-dark/95 backdrop-blur-md border-t border-gold/30 text-white shadow-2xl py-2 px-4">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-3">
        {/* Left Toll-Free & Tagline */}
        <div className="flex items-center gap-4 text-xs">
          <a href="tel:18005724546" className="flex items-center gap-1.5 font-semibold text-gold hover:text-white transition-colors">
            <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.338c0-1.07.897-1.988 1.966-1.988H6.75c.553 0 1.048.37 1.218.896l1.094 3.283a1.25 1.25 0 01-.287 1.286L7.5 11.09c1.047 2.02 2.758 3.73 4.793 4.793l1.273-1.275a1.25 1.25 0 011.286-.287l3.283 1.094c.527.176.896.666.896 1.218v2.534c0 1.069-.918 1.966-1.988 1.966C8.316 21.133 2.867 15.684 2.25 6.338z" />
            </svg>
            <span>Toll-Free: 1800 572 4546</span>
          </a>
          <span className="hidden md:inline text-white/40">|</span>
          <span className="hidden md:inline text-white/70 font-serif font-medium">Laxmi Daily Feast — Dana Dana Swaad Ka Khazana</span>
        </div>

        {/* Right Social Media Icons */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <span className="text-white/50 text-[11px] font-medium mr-1 hidden sm:inline">Follow Us:</span>
          
          {/* Facebook */}
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            title="Facebook"
            className="w-7 sm:w-8 h-7 sm:h-8 rounded-lg bg-white/10 border border-white/15 hover:bg-gold hover:text-charcoal flex items-center justify-center transition-all duration-200 text-gold shadow-md hover:scale-110"
          >
            <FacebookIcon className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            title="Instagram"
            className="w-7 sm:w-8 h-7 sm:h-8 rounded-lg bg-white/10 border border-white/15 hover:bg-gold hover:text-charcoal flex items-center justify-center transition-all duration-200 text-gold shadow-md hover:scale-110"
          >
            <InstagramIcon className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/919825045598"
            target="_blank"
            rel="noopener noreferrer"
            title="WhatsApp"
            className="w-7 sm:w-8 h-7 sm:h-8 rounded-lg bg-white/10 border border-white/15 hover:bg-[#25D366] hover:text-white flex items-center justify-center transition-all duration-200 text-[#25D366] shadow-md hover:scale-110"
          >
            <WhatsAppIcon className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
          </a>

          {/* YouTube */}
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            title="YouTube"
            className="w-7 sm:w-8 h-7 sm:h-8 rounded-lg bg-white/10 border border-white/15 hover:bg-[#FF0000] hover:text-white flex items-center justify-center transition-all duration-200 text-gold shadow-md hover:scale-110"
          >
            <YouTubeIcon className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            className="w-7 sm:w-8 h-7 sm:h-8 rounded-lg bg-white/10 border border-white/15 hover:bg-[#0A66C2] hover:text-white flex items-center justify-center transition-all duration-200 text-gold shadow-md hover:scale-110"
          >
            <LinkedInIcon className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
          </a>
        </div>
      </div>
    </div>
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

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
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

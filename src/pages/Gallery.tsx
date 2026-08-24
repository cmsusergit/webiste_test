import { useState } from 'react'
import type { NavigateFn } from '../types'
import { galleryImages } from '../data'

interface GalleryProps {
  navigate: NavigateFn
}

const galleryCategories = ['All', 'Products', 'Mill', 'Processing', 'Packaging']

export default function Gallery({ navigate }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxImg, setLightboxImg] = useState<(typeof galleryImages)[0] | null>(null)

  const filtered =
    activeCategory === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory)

  return (
    <div className="min-h-screen bg-cream">
      {/* Page header with Pure High-Definition Photo Background */}
      <div className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&q=80&w=2000"
            alt="Laxmi Dals Media Gallery Milling Plant"
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
          <nav className="flex items-center gap-2 text-xs text-white/40 mb-6 animate-fade-in-up">
            <button onClick={() => navigate('home')} className="hover:text-white/70 transition-colors">Home</button>
            <span>/</span>
            <span className="text-white/65">Gallery</span>
          </nav>
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3 animate-fade-in-up">📸 Vasad Facility & Heritage</p>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-white mb-4 animate-fade-in-up-delay-1">Our Heritage in Pictures</h1>
          <p className="text-white/75 max-w-lg leading-relaxed text-base animate-fade-in-up-delay-2">
            Take a visual tour of our state-of-the-art milling plants, optical sortex machinery, packaging units, and rich company history spanning over 6 decades.
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-5 lg:px-10 py-12">
        {/* Category filter */}
        <div className="flex items-center gap-2 flex-wrap mb-10">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 text-sm font-medium rounded-full transition-colors ${
                activeCategory === cat
                  ? 'bg-primary text-white'
                  : 'bg-white text-charcoal/70 hover:text-primary hover:bg-primary/5 border border-sand'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filtered.map((img) => (
            <div
              key={img.id}
              className="group relative break-inside-avoid rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-all duration-300"
              onClick={() => setLightboxImg(img)}
            >
              <div className="bg-sand">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/30 transition-colors duration-300 flex items-end p-5">
                <div className="translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="inline-block text-[10px] font-semibold text-white/80 bg-white/20 px-2.5 py-1 rounded-full mb-2 uppercase tracking-wide">
                    {img.category}
                  </span>
                  <p className="text-white text-sm font-medium leading-snug">{img.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-charcoal/40">
            <p className="text-lg font-medium">No images in this category yet.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-[100] bg-charcoal/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <button
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            onClick={() => setLightboxImg(null)}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div
            className="max-w-4xl w-full rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={lightboxImg.src.replace('w=600', 'w=1200')} alt={lightboxImg.alt} className="w-full object-cover" />
            <div className="bg-charcoal px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-semibold text-gold/80 uppercase tracking-wide">{lightboxImg.category}</span>
                  <p className="text-white text-sm mt-0.5">{lightboxImg.caption}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

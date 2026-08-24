import { useState } from 'react'
import type { NavigateFn } from '../types'
import { products } from '../data'
import type { Product } from '../data'

interface ProductsProps {
  navigate: NavigateFn
  initialProductId?: string | null
}

const categories = [
  'All',
  'Toor Dal',
  'Moong',
  'Chana',
  'Urad',
  'Masoor',
  'Val',
  'Rajma',
  'Peas',
  'Chola',
  'Choli',
  'Muth',
  'Mix Pulses',
  'Super Foods',
]

export default function Products({ navigate, initialProductId }: ProductsProps) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(
    initialProductId ? (products.find((p) => p.id === initialProductId) ?? null) : null
  )

  const filtered =
    activeCategory === 'All' ? products : products.filter((p) => p.category === activeCategory)

  if (selectedProduct) {
    return (
      <ProductDetail
        product={selectedProduct}
        onBack={() => setSelectedProduct(null)}
        navigate={navigate}
      />
    )
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Page header with Pure High-Definition Photo Background */}
      <div className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&q=80&w=2000"
            alt="Laxmi Dals Products Range Farm"
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
          <nav className="flex items-center gap-2 text-xs text-white/50 mb-6 animate-fade-in-up">
            <button onClick={() => navigate('home')} className="hover:text-white/80 transition-colors">Home</button>
            <span>/</span>
            <span className="text-white/75">Products</span>
          </nav>
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3 animate-fade-in-up">🌱 Authentic Vasad Pulses</p>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-white mb-4 animate-fade-in-up-delay-1">Our Premium Range of Toor Dal</h1>
          <p className="text-white/75 max-w-lg leading-relaxed text-base animate-fade-in-up-delay-2">
            Explore Laxmi Daily Feast's complete selection of unpolished, oily polished, catering toor dal, and premium pulses processed at our ultra-modern Vasad facility.
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-5 lg:px-10 py-12">
        {/* Category filter */}
        <div className="flex items-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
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

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="overflow-hidden h-56 bg-sand">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <span className="inline-block text-[11px] font-semibold text-secondary bg-secondary/10 px-2.5 py-1 rounded-full uppercase tracking-wide mb-3">
                  {product.category}
                </span>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">{product.name}</h3>
                <p className="text-sm text-charcoal/55 leading-relaxed mb-4">{product.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {product.packSizes.map((size) => (
                    <span key={size} className="text-[11px] font-medium text-charcoal/60 bg-sand px-2.5 py-1 rounded-md">
                      {size}
                    </span>
                  ))}
                </div>
                <button
                  className="w-full py-2.5 bg-primary text-white text-sm font-semibold rounded-lg group-hover:bg-primary-dark transition-colors"
                  onClick={(e) => { e.stopPropagation(); setSelectedProduct(product) }}
                >
                  View Product
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Product Detail ───────────────────────────────────────────────────────────

interface ProductDetailProps {
  product: Product
  onBack: () => void
  navigate: NavigateFn
}

function ProductDetail({ product, onBack, navigate }: ProductDetailProps) {
  const [activeSize, setActiveSize] = useState(product.packSizes[1] ?? product.packSizes[0])
  const related = products.filter((p) => p.id !== product.id && p.category !== product.category).slice(0, 3)

  return (
    <div className="min-h-screen bg-cream pt-24">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-10 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-charcoal/50 mb-8">
          <button onClick={() => navigate('home')} className="hover:text-primary transition-colors">Home</button>
          <span>/</span>
          <button onClick={onBack} className="hover:text-primary transition-colors">Products</button>
          <span>/</span>
          <span className="text-charcoal/75">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
          {/* Image */}
          <div className="rounded-2xl overflow-hidden h-[360px] lg:h-[480px] bg-sand">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div>
            <span className="inline-block text-xs font-semibold text-secondary bg-secondary/10 px-2.5 py-1 rounded-full uppercase tracking-wide mb-4">
              {product.category}
            </span>
            <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-charcoal mb-4">
              {product.name}
            </h1>
            <p className="text-charcoal/65 leading-relaxed mb-8">{product.longDescription}</p>

            <div className="mb-7">
              <p className="text-xs font-semibold text-charcoal/45 uppercase tracking-wide mb-3">Available Pack Sizes</p>
              <div className="flex flex-wrap gap-2">
                {product.packSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setActiveSize(size)}
                    className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      activeSize === size
                        ? 'bg-primary text-white'
                        : 'bg-white border border-sand text-charcoal hover:border-primary/30 hover:text-primary'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 mb-8">
              <p className="text-xs font-semibold text-charcoal/45 uppercase tracking-wide mb-4">Product Information</p>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key}>
                    <dt className="text-xs text-charcoal/45">{key}</dt>
                    <dd className="text-sm font-medium text-charcoal mt-0.5">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => navigate('contact')}
                className="flex-1 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors"
              >
                Send Enquiry
              </button>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-4 bg-[#25D366] text-white font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <WhatsAppIconSm />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div>
            <h2 className="font-serif text-2xl font-semibold text-charcoal mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((p) => (
                <div
                  key={p.id}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                  onClick={() => window.scrollTo({ top: 0 })}
                >
                  <div className="h-40 bg-sand overflow-hidden">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif text-base font-semibold text-charcoal mb-1">{p.name}</h3>
                    <p className="text-xs text-charcoal/55 mb-3">{p.description}</p>
                    <button className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors flex items-center gap-1">
                      View Product <span>→</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function WhatsAppIconSm() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

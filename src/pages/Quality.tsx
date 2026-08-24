import type { NavigateFn } from '../types'
import { qualitySteps, certifications } from '../data'
import ScrollReveal from '../components/ScrollReveal'

interface QualityProps {
  navigate: NavigateFn
}

const qualityDetails = [
  {
    title: 'Raw Material Selection & Laboratory Inspection',
    desc: 'We partner with trusted farmers and procurement agents across Gujarat and India to source pulses that meet our intake quality standards. Every lot arriving at our Vasad facility is inspected by our quality control team and on-site laboratory for size uniformity, colour, moisture content, and absence of foreign matter before being accepted into the process.',
    image: 'https://toordal.com/wp-content/uploads/2017/01/PLANTING-A.png',
    imgAlt: 'Planting stage green toor selection',
  },
  {
    title: 'Pre-Cleaning, Drying & De-husking',
    desc: 'Raw pulses pass through multi-stage pre-cleaning — screen separators, de-stoners and aspirators remove stones, dust, pods, plastic and all foreign material. Controlled drying then reduces moisture to safe processing levels. De-husking equipment removes the outer husk with minimal breakage, preserving the nutritional core of each grain.',
    image: 'https://toordal.com/wp-content/uploads/2017/01/PROCESSING-A.png',
    imgAlt: 'Pre-cleaning and de-husking at Vasad facility',
  },
  {
    title: 'Sortex Colour Sorting & Hygienic Packaging',
    desc: 'Our Sortex colour-sorting system with 2048 sensor cameras removes discoloured grains, green grains and any remaining foreign matter to deliver a visually uniform product. Finished dals are then packed using automatic weighing and filling equipment into food-grade BOPP bags in a hygienic packaging environment, sealed for freshness and shelf life.',
    image: 'https://toordal.com/wp-content/uploads/2017/01/PACKAGING-A.png',
    imgAlt: 'Automated BOPP packaging stage',
  },
]

export default function Quality({ navigate }: QualityProps) {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero with Pure High-Definition Photo Background */}
      <div className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000"
            alt="Laxmi Dals Quality Standards Lab"
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
          <nav className="flex items-center gap-2 text-xs text-white/40 mb-6 animate-fade-in-up">
            <button onClick={() => navigate('home')} className="hover:text-white/70 transition-colors">Home</button>
            <span>/</span>
            <span className="text-white/65">Quality</span>
          </nav>
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3 animate-fade-in-up">🔬 Farm to Pack Journey</p>
          <h1 className="font-serif text-4xl lg:text-6xl font-semibold text-white mb-5 max-w-2xl leading-tight animate-fade-in-up-delay-1">
            Uncompromised Quality & Purity
          </h1>
          <p className="text-white/75 max-w-xl leading-relaxed text-base animate-fade-in-up-delay-2">
            Our 7-step quality control process ensures every grain of Laxmi Toor Dal meets international standards for cleanliness, taste, and nutrition.
          </p>
        </div>
      </div>

      {/* Process steps */}
      <ScrollReveal>
        <section className="py-12 lg:py-16 relative overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
            <div className="text-center mb-14 animate-fade-in-up">
              <p className="text-xs font-semibold text-secondary tracking-[0.2em] uppercase mb-3">Farm-to-Pack Journey</p>
              <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-charcoal">From Pulse to Pack</h2>
              <p className="text-charcoal/55 max-w-xl mx-auto mt-4 leading-relaxed">
                Nine carefully managed stages — from planting through hygienic packaging — ensure every Laxmi Dal meets the standards our customers depend on.
              </p>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
                {qualitySteps.map((step, idx) => (
                  <div
                    key={step.step}
                    className={`relative flex flex-col items-center text-center group animate-fade-in-up-delay-${(idx % 3) + 1}`}
                  >
                    <div className="relative z-10 w-16 h-16 rounded-2xl bg-primary-dark border-2 border-gold/40 flex items-center justify-center mb-4 shadow-xl group-hover:scale-110 group-hover:bg-gold group-hover:border-primary transition-all duration-300">
                      <span className="font-serif text-xl font-bold text-gold group-hover:text-charcoal transition-colors">{step.step}</span>
                    </div>
                    <h3 className="font-semibold text-charcoal text-sm mb-2 group-hover:text-primary transition-colors">{step.title}</h3>
                    <p className="text-xs text-charcoal/60 leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Quality details */}
      <ScrollReveal>
        <section className="py-12 lg:py-16 bg-white/60 border-t border-sand">
          <div className="max-w-[1280px] mx-auto px-5 lg:px-10 space-y-20">
            <div className="text-center mb-4 animate-fade-in-up">
              <p className="text-xs font-semibold text-secondary tracking-[0.2em] uppercase mb-3">In Depth</p>
              <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-charcoal">Quality at Every Stage</h2>
            </div>

            {qualityDetails.map((item, i) => (
              <div
                key={item.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={`animate-fade-in-up ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="rounded-3xl overflow-hidden h-[320px] bg-sand border-2 border-gold/30 shadow-xl group">
                    <img src={item.image} alt={item.imgAlt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                </div>
                <div className={`animate-fade-in-up-delay-1 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <span className="inline-block text-xs font-semibold text-gold bg-primary-dark/95 border border-gold/30 px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
                    Stage {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-charcoal mb-4">{item.title}</h3>
                  <p className="text-charcoal/65 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Quality philosophy */}
      <ScrollReveal>
        <section className="relative py-12 lg:py-16 bg-gradient-to-b from-primary-dark via-primary to-primary-dark text-white overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in-up">
                <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Our Philosophy</p>
                <h2 className="font-serif text-4xl font-semibold text-white mb-6 leading-tight">
                  Quality Begins at the Source, Not the Pack
                </h2>
                <p className="text-white/65 leading-relaxed mb-6">
                  At Laxmi Protein Products, our quality philosophy is built on a simple principle: quality begins with raw-material selection and continues without compromise through every stage — cleaning, drying, de-husking, splitting, grading, Sortex sorting, polishing and final packaging.
                </p>
                <p className="text-white/65 leading-relaxed">
                  Every team member, from the intake dock to the packaging line, takes personal responsibility for the Laxmi name on every pack. This is a belief we have held since 1959 — and it is why distributors, retailers and consumers continue to trust Laxmi Dals generation after generation.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-5 animate-fade-in-up-delay-1">
                {[
                  { value: '6', label: 'Quality Control Stages' },
                  { value: '100%', label: 'Batches Inspected' },
                  { value: '< 0.1%', label: 'Foreign Matter Tolerance' },
                  { value: '24h', label: 'Turnaround After Intake QC' },
                ].map(({ value, label }) => (
                  <div key={label} className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-5 text-center hover:border-gold/50 transition-colors shadow-lg">
                    <p className="font-serif text-3xl font-bold text-gold">{value}</p>
                    <p className="text-white/65 text-xs mt-1 leading-snug">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Certifications */}
      <ScrollReveal>
        <section className="py-12 lg:py-16 bg-cream border-t border-sand">
          <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
            <div className="text-center mb-12 animate-fade-in-up">
              <p className="text-xs font-semibold text-secondary tracking-[0.2em] uppercase mb-3">Compliance & Affiliations</p>
              <h2 className="font-serif text-4xl font-semibold text-charcoal mb-3">Certifications & Affiliations</h2>
              <p className="text-charcoal/55 max-w-lg mx-auto text-sm leading-relaxed">
                Laxmi Protein Products maintains applicable food safety certifications and industry affiliations. Please verify current status with the company before quoting in formal documents.
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {certifications.map((cert, idx) => (
                <div key={cert.name} className={`group bg-white rounded-2xl p-5 border border-sand/80 shadow-xs flex flex-col items-center text-center hover:border-gold hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up-delay-${(idx % 3) + 1}`}>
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
      </ScrollReveal>
    </div>
  )
}

function CertIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
  )
}

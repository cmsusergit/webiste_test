import type { NavigateFn } from '../types'
import { stats } from '../data'
import ScrollReveal from '../components/ScrollReveal'

interface AboutProps {
  navigate: NavigateFn
}

const values = [
  { title: 'Quality First', desc: 'Every decision — from raw material selection to final packaging — is guided by an unwavering commitment to product quality.' },
  { title: 'Consistency', desc: 'Our customers rely on receiving the same high-quality Laxmi Dals product every single batch, every single time.' },
  { title: 'Hygiene', desc: 'Clean processing at our Vasad facility and food-grade BOPP packaging ensure our pulses are safe and fresh when they reach you.' },
  { title: 'Heritage', desc: 'Since 1959, each generation has carried forward the values of Late Shri Shanabhai Darubhai Patel — Dana Dana Swaad Ka Khazana.' },
  { title: 'Transparency', desc: 'We believe in honest, open relationships with our farmers, suppliers, distributors and customers at every level.' },
  { title: 'Reliability', desc: 'We understand that distributors and bulk buyers depend on us. Reliable supply and timely delivery are non-negotiable commitments.' },
]

export default function About({ navigate }: AboutProps) {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero with Pure High-Definition Photo Background */}
      <div className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=2000"
            alt="Laxmi Dals Vasad Plant Heritage Farm"
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
          <nav className="flex items-center gap-2 text-xs text-white/40 mb-6">
            <button onClick={() => navigate('home')} className="hover:text-white/70 transition-colors">Home</button>
            <span>/</span>
            <span className="text-white/65">About Us</span>
          </nav>
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">🌟 65+ Years of Trust & Quality</p>
          <h1 className="font-serif text-4xl lg:text-6xl font-semibold text-white mb-5 max-w-2xl leading-tight">
            Crafting Purity & Taste Since 1959
          </h1>
          <p className="text-white/75 max-w-xl leading-relaxed text-base">
            From humble beginnings in Vasad, Gujarat to becoming India's most loved Laxmi Toor Dal brand, explore our heritage of quality milling, sustainable sourcing, and customer commitment.
          </p>
        </div>
      </div>

      {/* Story section */}
      <ScrollReveal>
        <section className="relative py-12 lg:py-16 bg-gradient-to-b from-cream via-sand/50 to-cream overflow-hidden">
          <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="relative rounded-3xl overflow-hidden h-[400px] lg:h-[520px] bg-sand border-2 border-gold/40 shadow-2xl group">
                <img
                  src="https://toordal.com/wp-content/uploads/2017/08/plain-min.jpg"
                  alt="Laxmi pulse processing facility at Vasad"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 bg-primary-dark/95 backdrop-blur-md p-4 rounded-2xl border border-gold/30 text-white">
                  <p className="font-serif text-lg font-semibold text-gold">Shri Mahalaxmi Pulse Mills</p>
                  <p className="text-xs text-white/70">Modern Automated Vasad Processing Plant</p>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-secondary tracking-[0.2em] uppercase mb-3">Who We Are</p>
                <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-charcoal mb-6 leading-tight">
                  A Trusted Name in Pulse Milling Since 1959
                </h2>
                <div className="space-y-4 text-charcoal/65 leading-relaxed">
                  <p>
                    Laxmi Protein Products Pvt. Ltd. traces its roots to 1959, when Late Shri Shanabhai Darubhai Patel founded Shri Mahalaxmi Pulse Mills in Vasad, Gujarat. Starting from a humble hand mill, the company has grown steadily over six and a half decades into a modern, fully automated pulse-processing organization.
                  </p>
                  <p>
                    A landmark milestone came in 2011 with the commissioning of a fully automated Toor Dal plant at Vasad, incorporating modern sorting, grading and packaging technology. Today, the Laxmi Daily Feast range covers over 50 product variants across 13 categories, distributed to homes, retailers and bulk buyers across multiple Indian states and international markets.
                  </p>
                  <p>
                    We work closely with trusted farmers and procurement partners across Gujarat and India to ensure our raw materials meet stringent quality benchmarks — because great dal begins with great pulses.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Stats */}
      <ScrollReveal>
        <section className="relative py-10 lg:py-12 bg-gradient-to-r from-primary-dark via-primary to-primary-dark overflow-hidden border-y border-gold/30">
          <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map(({ value, label }) => (
                <div key={label} className="text-center">
                  <p className="font-serif text-4xl lg:text-5xl font-bold text-gold">{value}</p>
                  <p className="text-white/70 text-xs sm:text-sm mt-2 font-medium">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Mission / Vision */}
      <ScrollReveal>
        <section className="relative py-12 lg:py-16 bg-sand/60 border-b border-sand">
          <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  label: 'Our Mission',
                  text: 'To deliver consistently high-quality, hygienically processed pulses from our Vasad facility to homes and businesses — making nutritious, authentic dal accessible across India and internationally.',
                  accent: 'bg-primary',
                },
                {
                  label: 'Our Vision',
                  text: "To be India's most trusted name in pulse milling — recognized for uncompromising quality, modern processing, reliable supply and genuine care for our customers.",
                  accent: 'bg-gold',
                },
                {
                  label: 'Our Heritage',
                  text: 'Since 1959, when our founder Late Shri Shanabhai Darubhai Patel began with a hand mill, each generation has carried forward the same belief: Dana Dana Swaad Ka Khazana — every grain is a treasury of taste.',
                  accent: 'bg-secondary',
                },
              ].map(({ label, text, accent }) => (
                <div key={label} className="bg-white/90 backdrop-blur-md rounded-2xl p-8 border border-sand/80 shadow-md hover:border-gold/60 transition-all hover:-translate-y-1">
                  <div className={`w-1.5 h-10 ${accent} rounded-full mb-5`} />
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">{label}</h3>
                  <p className="text-charcoal/65 leading-relaxed text-sm">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Values */}
      <ScrollReveal>
        <section className="relative py-12 lg:py-16 bg-cream">
          <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
            <div className="text-center mb-14">
              <p className="text-xs font-semibold text-secondary tracking-[0.2em] uppercase mb-3">What We Stand For</p>
              <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-charcoal">Our Values</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map(({ title, desc }) => (
                <div key={title} className="bg-white/90 backdrop-blur-md rounded-2xl p-7 border border-sand/80 shadow-sm hover:border-gold/50 transition-all hover:-translate-y-1">
                  <div className="w-8 h-8 rounded-lg bg-gold/20 border border-gold/40 flex items-center justify-center mb-5">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                  </div>
                  <h3 className="font-semibold text-charcoal mb-2">{title}</h3>
                  <p className="text-sm text-charcoal/60 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Infrastructure */}
      <ScrollReveal>
        <section className="relative py-12 lg:py-16 bg-gradient-to-b from-cream via-sand/40 to-cream border-t border-sand">
          <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <p className="text-xs font-semibold text-secondary tracking-[0.2em] uppercase mb-3">Infrastructure</p>
                <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-charcoal mb-6 leading-tight">
                  Fully Automated Facility in Vasad, Gujarat
                </h2>
                <div className="space-y-4 text-charcoal/65 leading-relaxed mb-8">
                  <p>
                    Our integrated processing facility at Approach Road, Vasad, Dist. Anand, Gujarat, is equipped with modern machinery for cleaning, drying, de-husking, splitting, grading, Sortex colour-sorting and hygienic packaging — handling the full farm-to-pack journey under one roof.
                  </p>
                  <p>
                    A dedicated quality control team and on-site laboratory monitor every stage of production — from raw material intake and laboratory checks through processing, sorting, grading and final packaging before dispatch.
                  </p>
                </div>
                <ul className="space-y-3">
                  {[
                    'Multi-stage pre-cleaning, de-stoning and aspiration equipment',
                    'Controlled drying and cooling systems',
                    'De-husking and splitting machinery',
                    'Electronic grading by size and density',
                    'Sortex colour-sorting with 2048 sensor cameras',
                    'Automatic weighing, filling and packaging lines',
                    'On-site quality control laboratory',
                    'Bulk storage for raw and finished goods',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-charcoal/70">
                      <CheckIcon className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl overflow-hidden h-[400px] bg-sand border-2 border-gold/30 shadow-xl group">
                <img
                  src="https://toordal.com/wp-content/uploads/2017/08/oily-min.jpg"
                  alt="Laxmi Dals warehouse and Vasad logistics"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* CTA */}
      <ScrollReveal>
        <section className="py-10 lg:py-12 bg-gradient-to-r from-primary-dark via-primary to-primary-dark text-white border-t border-gold/30">
          <div className="max-w-[1280px] mx-auto px-5 lg:px-10 text-center">
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-white mb-4">
              Ready to Work With Us?
            </h2>
            <p className="text-white/70 max-w-md mx-auto mb-8 text-sm">
              Reach out to discuss product requirements, bulk pricing or distributor enquiries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('contact')}
                className="px-7 py-4 bg-gold text-charcoal font-semibold rounded-xl hover:bg-turmeric transition-colors shadow-lg"
              >
                Get in Touch
              </button>
              <button
                onClick={() => navigate('products')}
                className="px-7 py-4 border-2 border-white/40 text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
              >
                View Our Products
              </button>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  )
}

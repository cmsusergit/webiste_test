import { useState } from 'react'
import type { NavigateFn } from '../types'
import { products } from '../data'
import ScrollReveal from '../components/ScrollReveal'

interface ContactProps {
  navigate: NavigateFn
}

interface FormData {
  fullName: string
  company: string
  phone: string
  email: string
  product: string
  quantity: string
  message: string
}

const initialForm: FormData = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  product: '',
  quantity: '',
  message: '',
}

export default function Contact({ navigate }: ContactProps) {
  const [form, setForm] = useState<FormData>(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const update = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero with Pure High-Definition Photo Background */}
      <div className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
            alt="Laxmi Dals Vasad Corporate Facility"
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
          <nav className="flex items-center gap-2 text-xs text-white/40 mb-6">
            <button onClick={() => navigate('home')} className="hover:text-white/70 transition-colors">Home</button>
            <span>/</span>
            <span className="text-white/65">Contact</span>
          </nav>
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">📞 Get In Touch</p>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-white mb-4">
            We're Here to Help You
          </h1>
          <p className="text-white/75 max-w-lg leading-relaxed text-base">
            Have questions about bulk orders, dealership opportunities, or product details? Reach out to our team at Vasad, Gujarat.
          </p>
        </div>
      </div>

      <ScrollReveal>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2">Our Details</h2>
              <p className="text-charcoal/55 text-sm mb-8 leading-relaxed">
                Laxmi Protein Products Pvt. Ltd. — reach out through any of the channels below and our team will respond promptly.
              </p>

              <div className="space-y-6 mb-10">
                {[
                  {
                    icon: <PhoneIcon className="w-5 h-5" />,
                    label: 'Domestic Enquiry (Toll-Free)',
                    items: ['1800 572 4546'],
                    href: 'tel:18005724546',
                  },
                  {
                    icon: <PhoneIcon className="w-5 h-5" />,
                    label: 'International / Corporate',
                    items: ['+91 98250 45598'],
                    href: 'tel:+919825045598',
                  },
                  {
                    icon: <MailIcon className="w-5 h-5" />,
                    label: 'Email',
                    items: ['info@toordal.com'],
                    href: 'mailto:info@toordal.com',
                  },
                  {
                    icon: <LocationIcon className="w-5 h-5" />,
                    label: 'Address',
                    items: ['Approach Road, Vasad — 388 306', 'Dist. Anand, Gujarat, India'],
                  },
                ].map(({ icon, label, items, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      {icon}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-1">{label}</p>
                      {items.map((item) =>
                        href ? (
                          <a key={item} href={href} className="block text-sm font-medium text-charcoal hover:text-primary transition-colors">
                            {item}
                          </a>
                        ) : (
                          <p key={item} className="text-sm text-charcoal/65">{item}</p>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>

            {/* Business hours */}
            <div className="bg-sand rounded-xl p-5">
              <h3 className="font-semibold text-charcoal text-sm mb-3">Business Hours</h3>
              <div className="space-y-2">
                {[
                  { day: 'Monday – Saturday', time: '10:00 AM – 6:00 PM IST' },
                  { day: 'Sunday', time: 'Closed' },
                ].map(({ day, time }) => (
                  <div key={day} className="flex justify-between text-sm">
                    <span className="text-charcoal/60">{day}</span>
                    <span className="font-medium text-charcoal">{time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919825045598"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full flex items-center justify-center gap-3 py-3.5 bg-[#25D366] text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-primary/5 border border-primary/15 rounded-2xl p-12 flex flex-col items-center justify-center text-center min-h-[500px]">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-5">
                  <CheckCircleIcon className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-3xl font-semibold text-charcoal mb-3">
                  Enquiry Received
                </h3>
                <p className="text-charcoal/60 max-w-sm leading-relaxed mb-8">
                  Thank you for contacting Laxmi Protein Products Pvt. Ltd. Our team will review your enquiry and respond within 1 business day.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-white transition-all"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-6">Send an Enquiry</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField label="Full Name" id="fullName" required>
                      <input
                        id="fullName"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={form.fullName}
                        onChange={update('fullName')}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="Company Name" id="company">
                      <input
                        id="company"
                        type="text"
                        placeholder="Company or business name"
                        value={form.company}
                        onChange={update('company')}
                        className={inputClass}
                      />
                    </FormField>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField label="Phone Number" id="phone" required>
                      <input
                        id="phone"
                        type="tel"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        value={form.phone}
                        onChange={update('phone')}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="Email Address" id="email">
                      <input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={update('email')}
                        className={inputClass}
                      />
                    </FormField>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField label="Interested Product" id="product">
                      <select
                        id="product"
                        value={form.product}
                        onChange={update('product')}
                        className={inputClass}
                      >
                        <option value="">Select a product</option>
                        {products.map((p) => (
                          <option key={p.id} value={p.name}>{p.name}</option>
                        ))}
                        <option value="bulk">Bulk / Wholesale</option>
                        <option value="mixed">Multiple Products</option>
                        <option value="other">Other Enquiry</option>
                      </select>
                    </FormField>
                    <FormField label="Quantity / Requirement" id="quantity">
                      <input
                        id="quantity"
                        type="text"
                        placeholder="e.g. 100 kg / month"
                        value={form.quantity}
                        onChange={update('quantity')}
                        className={inputClass}
                      />
                    </FormField>
                  </div>

                  <FormField label="Message" id="message">
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Tell us about your requirements, sourcing frequency, or any questions..."
                      value={form.message}
                      onChange={update('message')}
                      className={`${inputClass} resize-none`}
                    />
                  </FormField>

                  <button
                    type="submit"
                    className="w-full py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-colors text-base"
                  >
                    Submit Enquiry
                  </button>
                  <p className="text-xs text-charcoal/40 text-center">
                    We typically respond within 1 business day. Your information is kept strictly private.
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Interactive Google Map */}
        <div className="mt-16">
          <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-gold/30 h-[380px] sm:h-[450px]">
            <iframe
              title="Laxmi Protein Products Pvt. Ltd. Vasad Plant Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14749.967883296213!2d73.06385295!3d22.44810695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc04cb7d8a6e9%3A0x6b8f368eb1a6b0c2!2sVasad%2C%20Gujarat%20388306!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        </div>
      </ScrollReveal>

      {/* Mobile sticky bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-sand p-3 flex gap-2">
        <a
          href="tel:18005724546"
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-white text-sm font-semibold rounded-lg"
        >
          <PhoneIcon className="w-4 h-4" />
          Call
        </a>
        <a
          href="https://wa.me/919825045598"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white text-sm font-semibold rounded-lg"
        >
          <WhatsAppIcon className="w-4 h-4" />
          WhatsApp
        </a>
      </div>
      <div className="lg:hidden h-16" />
    </div>
  )
}

const inputClass =
  'w-full px-4 py-3 text-sm bg-cream border border-sand rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-colors placeholder:text-charcoal/35'

function FormField({
  label,
  id,
  required,
  children,
}: {
  label: string
  id: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-charcoal/50 uppercase tracking-wide mb-1.5">
        {label}
        {required && <span className="text-turmeric ml-0.5">*</span>}
      </label>
      {children}
    </div>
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
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  )
}

function LocationIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  )
}

function LocationIconLg({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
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

function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

const courses = [
  'MBBS', 'BDS', 'Nursing', 'Pharmacy', 'Physiotherapy', 'Public Health', 'MD/MS', 'Allied Health Sciences',
]

const countries = [
  'Philippines', 'Kazakhstan', 'Uzbekistan', 'Indonesia', 'Russia', 'Georgia', 'Kyrgyzstan', 'Nepal', 'Other',
]

const contactInfo = [
  {
    icon: Phone,
    label: 'Call Us',
    value: '+91 9251237138',
    sub: 'Mon–Sat, 9am–7pm IST',
    href: 'tel:+919251237138',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'srglobaleducationofficial@gmail.com',
    sub: 'Replies within 4 hours',
    href: 'mailto:srglobaleducationofficial@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Visit Us',
    value: 'Rishikesh, India',
    sub: 'Rishikesh, India',
    href: '#',
  },
  {
    icon: Clock,
    label: 'Office Hours',
    value: 'Mon–Sat: 9am–7pm',
    sub: 'Emergency: 24/7 WhatsApp',
    href: '#',
  },
]

export function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '', phone: '', email: '', course: '', country: '', message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.05 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.phone.trim() || !/^\+?[\d\s-]{8,}$/.test(form.phone)) e.phone = 'Valid phone number required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.course) e.course = 'Please select a course'
    if (!form.country) e.country = 'Please select a country'
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setErrors({})
    setLoading(true)
    // Simulate form submission
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  const handleChange = (key: string, value: string) => {
    setForm(f => ({ ...f, [key]: value }))
    if (errors[key]) setErrors(e => ({ ...e, [key]: '' }))
  }

  return (
    <section id="contact" className="py-24 bg-[#0B1F3A] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-[#132D5E]/60 blur-3xl" />
      </div>

      <div ref={ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? 'revealed' : ''}`}>
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="section-label">Get In Touch</span>
            <div className="gold-line" />
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Begin Your{' '}
            <span className="italic text-[#D4AF37]">Journey</span>{' '}
            Today
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Fill out the form and one of our senior counselors will call you back within 2 hours — no obligation, completely free.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map(({ icon: Icon, label, value, sub, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-start gap-4 p-5 rounded-2xl border border-white/8 hover:border-[#D4AF37]/30 hover:bg-white/5 transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 group-hover:bg-[#D4AF37] flex items-center justify-center flex-shrink-0 transition-all duration-300">
                  <Icon className="w-5 h-5 text-[#D4AF37] group-hover:text-[#0B1F3A] transition-colors duration-300" />
                </div>
                <div>
                  <div className="text-white/50 text-xs font-semibold uppercase tracking-wide mb-1">{label}</div>
                  <div className="text-white font-semibold">{value}</div>
                  <div className="text-white/40 text-xs mt-0.5">{sub}</div>
                </div>
              </a>
            ))}

            {/* Social proof */}
            <div className="p-5 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/20">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-white font-bold text-sm">Free Counseling Session</span>
              </div>
              <p className="text-white/60 text-xs leading-relaxed">
                No fees. No commitment. Our counselors provide honest, personalized guidance — even if you choose not to work with us.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 rounded-3xl border border-[#D4AF37]/20 bg-white/5">
                <div className="w-20 h-20 rounded-full bg-[#D4AF37]/15 border-2 border-[#D4AF37] flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-[#D4AF37]" />
                </div>
                <h3
                  className="text-2xl font-bold text-white mb-3"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Application Received!
                </h3>
                <p className="text-white/60 mb-6 max-w-sm">
                  Thank you, {form.name}. Our senior counselor will contact you at {form.phone} within 2 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', course: '', country: '', message: '' }) }}
                  className="text-[#D4AF37] border border-[#D4AF37]/40 px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#D4AF37]/10 transition-all"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white/5 rounded-3xl p-8 border border-white/8 space-y-5"
                noValidate
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-white/60 text-xs font-semibold uppercase tracking-wide mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your full name"
                      className={`input-gold w-full bg-white/8 border rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm transition-all ${
                        errors.name ? 'border-red-400' : 'border-white/15'
                      }`}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-white/60 text-xs font-semibold uppercase tracking-wide mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 9251237138"
                      className={`input-gold w-full bg-white/8 border rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm transition-all ${
                        errors.phone ? 'border-red-400' : 'border-white/15'
                      }`}
                    />
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-white/60 text-xs font-semibold uppercase tracking-wide mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="your.email@example.com"
                    className={`input-gold w-full bg-white/8 border rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm transition-all ${
                      errors.email ? 'border-red-400' : 'border-white/15'
                    }`}
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Course */}
                  <div>
                    <label className="block text-white/60 text-xs font-semibold uppercase tracking-wide mb-2">
                      Course Interest *
                    </label>
                    <select
                      value={form.course}
                      onChange={(e) => handleChange('course', e.target.value)}
                      className={`input-gold w-full bg-[#0B1F3A] border rounded-xl px-4 py-3 text-white text-sm transition-all appearance-none ${
                        errors.course ? 'border-red-400' : 'border-white/15'
                      } ${!form.course ? 'text-white/30' : ''}`}
                    >
                      <option value="" disabled>Select Course</option>
                      {courses.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    {errors.course && <p className="text-red-400 text-xs mt-1">{errors.course}</p>}
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-white/60 text-xs font-semibold uppercase tracking-wide mb-2">
                      Preferred Country *
                    </label>
                    <select
                      value={form.country}
                      onChange={(e) => handleChange('country', e.target.value)}
                      className={`input-gold w-full bg-[#0B1F3A] border rounded-xl px-4 py-3 text-white text-sm transition-all appearance-none ${
                        errors.country ? 'border-red-400' : 'border-white/15'
                      } ${!form.country ? 'text-white/30' : ''}`}
                    >
                      <option value="" disabled>Select Country</option>
                      {countries.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    {errors.country && <p className="text-red-400 text-xs mt-1">{errors.country}</p>}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-white/60 text-xs font-semibold uppercase tracking-wide mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us about your background, NEET score, budget, or any specific questions..."
                    rows={4}
                    className="input-gold w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm resize-none transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-gold text-[#0B1F3A] font-bold py-4 rounded-xl text-base flex items-center justify-center gap-3 shadow-2xl disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-[#0B1F3A]/30 border-t-[#0B1F3A] rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Request Free Counseling
                    </>
                  )}
                </button>

                <p className="text-white/30 text-xs text-center">
                  By submitting, you agree to be contacted by SR Global Education. Your data is never shared with third parties.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

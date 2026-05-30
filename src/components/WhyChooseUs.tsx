import { useEffect, useRef, useState } from 'react'
import { Users, Zap, Shield, Star, DollarSign, HeadphonesIcon, PlaneLanding, Home } from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Expert Counselors',
    desc: 'Former international medical students and certified education consultants with 10+ years of placement experience.',
    color: 'from-blue-500 to-blue-700',
  },
  {
    icon: Zap,
    title: 'Fast Admission Process',
    desc: 'From first consultation to admission letter in as few as 14 days. Speed without cutting corners.',
    color: 'from-amber-500 to-amber-700',
  },
  {
    icon: Shield,
    title: 'Visa Assistance',
    desc: '98% first-attempt visa success rate. Our dedicated visa team has never missed a student\'s intake deadline.',
    color: 'from-emerald-500 to-emerald-700',
  },
  {
    icon: Star,
    title: 'Scholarship Guidance',
    desc: 'We identify merit scholarships, government schemes, and fee waivers that can save students up to 30% on tuition.',
    color: 'from-purple-500 to-purple-700',
  },
  {
    icon: DollarSign,
    title: 'Affordable Fees',
    desc: 'Transparent pricing with zero hidden charges. What we quote is exactly what you pay — always.',
    color: 'from-rose-500 to-rose-700',
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Student Support',
    desc: 'Our support team is available round-the-clock via WhatsApp, call, and email — before, during, and after enrollment.',
    color: 'from-teal-500 to-teal-700',
  },
  {
    icon: PlaneLanding,
    title: 'Airport Pickup',
    desc: 'Local ground teams in every partner country greet students at the airport and assist with initial settlement.',
    color: 'from-indigo-500 to-indigo-700',
  },
  {
    icon: Home,
    title: 'Hostel Assistance',
    desc: 'We help secure safe, clean, pre-inspected accommodation near campus so students can focus on academics.',
    color: 'from-orange-500 to-orange-700',
  },
]

export function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.05 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="why-us" className="py-24 bg-[#F9F7F2] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-[#D4AF37]/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-[#0B1F3A]/5 blur-3xl pointer-events-none" />

      <div ref={ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? 'revealed' : ''}`}>
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="section-label">Our Advantage</span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-bold text-[#0B1F3A]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Why Students{' '}
              <span className="italic text-[#D4AF37]">Choose Us</span>{' '}
              — Every Time
            </h2>
          </div>
          <div>
            <p className="text-lg text-[#64748B] leading-relaxed">
              In a market full of consultancies making promises, SR Global Education delivers results. Here's what makes us the first choice for 5,000+ students and their families.
            </p>
          </div>
        </div>

        {/* Features grid — asymmetric layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(({ icon: Icon, title, desc, color }, i) => (
            <div
              key={title}
              className={`group bg-white rounded-2xl p-6 shadow-sm border border-[#EDE9E0] premium-card ${
                i === 0 || i === 7 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3
                className="font-bold text-[#0B1F3A] text-lg mb-3"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {title}
              </h3>
              <p className="text-[#64748B] text-sm leading-relaxed">{desc}</p>

              {/* Hover accent */}
              <div className="mt-4 h-0.5 w-0 group-hover:w-16 bg-gradient-to-r from-[#D4AF37] to-[#D4AF37]/0 transition-all duration-500 rounded-full" />
            </div>
          ))}
        </div>

        {/* Bottom CTA banner */}
        <div className="mt-16 bg-[#0B1F3A] rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h3
              className="text-2xl lg:text-3xl font-bold text-white mb-3"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Ready to Start Your Medical Journey?
            </h3>
            <p className="text-white/60 max-w-xl">
              Join thousands of Indian students who trusted SR Global Education to guide them toward their international medical career.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
            <button
              onClick={() => {
                const el = document.querySelector('#contact')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-gold text-[#0B1F3A] font-bold px-8 py-4 rounded-xl shadow-2xl whitespace-nowrap"
            >
              Book Free Counseling
            </button>
            <a
              href="https://wa.me/919251237138?text=Hello%20SR%20Global%20Education%2C%20I%20would%20like%20to%20connect%20with%20you%20via%20WhatsApp."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border-2 border-white/20 hover:border-white/50 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:bg-white/5 whitespace-nowrap"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#25D366]">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

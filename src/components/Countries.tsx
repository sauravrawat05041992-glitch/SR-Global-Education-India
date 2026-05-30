import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Calendar, DollarSign, Clock, BookOpen } from 'lucide-react'

const countries = [
  {
    name: 'Philippines',
    code: 'ph',
    flagCode: 'ph',
    highlight: 'Most Popular',
    tuition: '$3,000–$5,000/yr',
    duration: '5.5 Years',
    medium: 'English',
    intake: 'June & October',
    universities: 40,
    color: 'from-blue-800 to-blue-600',
    image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=600&q=80',
  },
  {
    name: 'Kazakhstan',
    code: 'kz',
    flagCode: 'kz',
    tuition: '$3,500–$5,500/yr',
    duration: '6 Years',
    medium: 'English',
    intake: 'September',
    universities: 18,
    color: 'from-sky-800 to-sky-600',
    image: 'https://images.unsplash.com/photo-1485217988980-11786ced9454?w=600&q=80',
  },
  {
    name: 'Uzbekistan',
    code: 'uz',
    flagCode: 'uz',
    highlight: 'Affordable',
    tuition: '$2,800–$4,500/yr',
    duration: '6 Years',
    medium: 'English',
    intake: 'September',
    universities: 12,
    color: 'from-emerald-800 to-emerald-600',
    image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?w=600&q=80',
  },
  {
    name: 'Indonesia',
    code: 'id',
    flagCode: 'id',
    tuition: '$4,000–$6,000/yr',
    duration: '5.5 Years',
    medium: 'English',
    intake: 'August & February',
    universities: 15,
    color: 'from-red-800 to-red-600',
    image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=600&q=80',
  },
  {
    name: 'Russia',
    code: 'ru',
    flagCode: 'ru',
    tuition: '$4,500–$7,000/yr',
    duration: '6 Years',
    medium: 'English/Russian',
    intake: 'September',
    universities: 35,
    color: 'from-rose-900 to-rose-700',
    image: 'https://images.unsplash.com/photo-1513326738677-b964603b136d?w=600&q=80',
  },
  {
    name: 'Georgia',
    code: 'ge',
    flagCode: 'ge',
    highlight: 'NMC Recognized',
    tuition: '$4,000–$6,500/yr',
    duration: '6 Years',
    medium: 'English',
    intake: 'September',
    universities: 10,
    color: 'from-orange-800 to-orange-600',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80',
  },
  {
    name: 'Kyrgyzstan',
    code: 'kg',
    flagCode: 'kg',
    tuition: '$2,500–$4,000/yr',
    duration: '6 Years',
    medium: 'English',
    intake: 'September',
    universities: 8,
    color: 'from-red-900 to-red-700',
    image: 'https://images.unsplash.com/photo-1558642891-54be180ea339?w=600&q=80',
  },
  {
    name: 'Nepal',
    code: 'np',
    flagCode: 'np',
    tuition: '$3,000–$5,000/yr',
    duration: '5.5 Years',
    medium: 'English',
    intake: 'January & July',
    universities: 14,
    color: 'from-purple-900 to-purple-700',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80',
  },
]

export function Countries() {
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
    <section id="countries" className="py-24 bg-[#0B1F3A] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full border border-[#D4AF37]/30" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full border border-[#D4AF37]/20" />
      </div>

      <div ref={ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? 'revealed' : ''}`}>
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="section-label">Global Destinations</span>
            <div className="gold-line" />
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Countries We{' '}
            <span className="italic text-[#D4AF37]">Serve</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Explore our carefully curated partner destinations offering NMC/WHO-recognized medical degrees at world-class institutions.
          </p>
        </div>

        {/* Country grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {countries.map((country, i) => (
            <div
              key={country.name}
              className="group relative rounded-3xl overflow-hidden cursor-pointer premium-card"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {/* Background image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={country.image}
                  alt={country.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/50 to-transparent" />

                {/* Flag + Name */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <img
                    src={`https://flagcdn.com/32x24/${country.flagCode}.png`}
                    alt={`${country.name} flag`}
                    className="flag-img w-8 h-6"
                  />
                  <span className="text-white font-bold text-sm">{country.name}</span>
                </div>

                {/* Highlight badge */}
                {country.highlight && (
                  <div className="absolute top-4 right-4">
                    <span className="chip bg-[#D4AF37] text-[#0B1F3A]">{country.highlight}</span>
                  </div>
                )}

                {/* Universities count */}
                <div className="absolute bottom-4 left-4">
                  <span className="text-white/80 text-xs font-medium">
                    {country.universities} Universities
                  </span>
                </div>
              </div>

              {/* Card content */}
              <div className="bg-white p-5">
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-start gap-2">
                    <DollarSign className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[#64748B] text-xs">Tuition Fees</div>
                      <div className="text-[#0B1F3A] text-xs font-semibold">{country.tuition}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[#64748B] text-xs">Duration</div>
                      <div className="text-[#0B1F3A] text-xs font-semibold">{country.duration}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <BookOpen className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[#64748B] text-xs">Medium</div>
                      <div className="text-[#0B1F3A] text-xs font-semibold">{country.medium}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[#64748B] text-xs">Intake</div>
                      <div className="text-[#0B1F3A] text-xs font-semibold">{country.intake}</div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const el = document.querySelector('#contact')
                    if (el) el.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#0B1F3A] hover:bg-[#132D5E] text-white text-sm font-semibold py-2.5 rounded-xl transition-all duration-300 group-hover:bg-[#D4AF37] group-hover:text-[#0B1F3A]"
                >
                  Explore Universities
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

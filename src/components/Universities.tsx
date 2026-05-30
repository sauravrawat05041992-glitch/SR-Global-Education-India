import { useEffect, useRef, useState } from 'react'
import { Star, MapPin, DollarSign, Award, Wifi, Home } from 'lucide-react'

const universities = [
  {
    name: 'University of Santo Tomas',
    country: 'Philippines',
    countryCode: 'ph',
    ranking: 'Top 5 in Asia',
    fees: '$4,200/yr',
    hostel: 'Available',
    recognition: ['WHO', 'NMC', 'FAIMER'],
    rating: 4.8,
    specialty: 'MBBS, MD',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80',
  },
  {
    name: 'Kazakh National Medical University',
    country: 'Kazakhstan',
    countryCode: 'kz',
    ranking: 'Ranked #1 in Kazakhstan',
    fees: '$4,800/yr',
    hostel: 'Available',
    recognition: ['WHO', 'NMC', 'WFME'],
    rating: 4.7,
    specialty: 'MBBS, MD',
    image: 'https://unsplash.com/photos/a-group-of-flags-that-are-on-a-stick-3zST0WnKRlA',
  },
  {
    name: 'Tashkent Medical Academy',
    country: 'Uzbekistan',
    countryCode: 'uz',
    ranking: 'Top Medical School',
    fees: '$3,200/yr',
    hostel: 'Available',
    recognition: ['WHO', 'NMC'],
    rating: 4.6,
    specialty: 'MBBS, Dentistry',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80',
  },
  {
    name: 'Universitas Indonesia (FKUI)',
    country: 'Indonesia',
    countryCode: 'id',
    ranking: 'QS Ranked University',
    fees: '$5,500/yr',
    hostel: 'Available',
    recognition: ['WHO', 'NMC', 'ASEAN'],
    rating: 4.7,
    specialty: 'MBBS, Nursing',
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=600&q=80',
  },
  {
    name: "I.M. Sechenov First Moscow State Medical University",
    country: 'Russia',
    countryCode: 'ru',
    ranking: 'Top 10 Medical — Russia',
    fees: '$5,800/yr',
    hostel: 'Available',
    recognition: ['WHO', 'NMC', 'ECFMG'],
    rating: 4.9,
    specialty: 'MBBS, MD',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600&q=80',
  },
  {
    name: 'Tbilisi State Medical University',
    country: 'Georgia',
    countryCode: 'ge',
    ranking: 'Top Medical School in Caucasus',
    fees: '$5,000/yr',
    hostel: 'Available',
    recognition: ['WHO', 'NMC', 'ECFMG'],
    rating: 4.8,
    specialty: 'MBBS, BDS',
    image: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=600&q=80',
  },
]

export function Universities() {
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
    <section id="universities" className="py-24 bg-[#F9F7F2] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#D4AF37]/6 blur-3xl pointer-events-none" />

      <div ref={ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? 'revealed' : ''}`}>
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="section-label">Partner Universities</span>
            <div className="gold-line" />
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Top Medical{' '}
            <span className="italic text-[#D4AF37]">Universities</span>
          </h2>
          <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
            Every institution in our network is carefully vetted for academic excellence, NMC recognition, and student welfare.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {universities.map((uni) => (
            <div
              key={uni.name}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#EDE9E0] premium-card group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={uni.image}
                  alt={uni.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/70 to-transparent" />

                {/* Country badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <img
                    src={`https://flagcdn.com/24x18/${uni.countryCode}.png`}
                    alt={uni.country}
                    className="flag-img"
                  />
                  <span className="text-white text-sm font-medium">{uni.country}</span>
                </div>

                {/* Rating */}
                <div className="absolute top-4 right-4 bg-white/95 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-[#D4AF37]" fill="#D4AF37" />
                  <span className="text-[#0B1F3A] text-xs font-bold">{uni.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className="font-bold text-[#0B1F3A] mb-1 text-lg leading-tight"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {uni.name}
                </h3>
                <div className="flex items-center gap-1.5 mb-4">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="text-[#64748B] text-sm">{uni.ranking}</span>
                </div>

                {/* Info chips */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <div className="flex items-center gap-1.5 bg-[#F9F7F2] rounded-lg px-3 py-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span className="text-[#0B1F3A] text-xs font-semibold">{uni.fees}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-[#F9F7F2] rounded-lg px-3 py-1.5">
                    <Home className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span className="text-[#0B1F3A] text-xs font-semibold">Hostel {uni.hostel}</span>
                  </div>
                </div>

                {/* Recognition badges */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {uni.recognition.map((badge) => (
                    <span
                      key={badge}
                      className="chip bg-[#0B1F3A]/8 text-[#0B1F3A] border border-[#0B1F3A]/10"
                    >
                      <Award className="w-2.5 h-2.5 mr-1" />
                      {badge}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => {
                    const el = document.querySelector('#contact')
                    if (el) el.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-300 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B1F3A]"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-[#64748B] mb-4">Explore all 100+ partner universities</p>
          <button
            onClick={() => {
              const el = document.querySelector('#contact')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn-gold text-[#0B1F3A] font-bold px-8 py-3 rounded-xl shadow-lg"
          >
            Get Full University List
          </button>
        </div>
      </div>
    </section>
  )
}

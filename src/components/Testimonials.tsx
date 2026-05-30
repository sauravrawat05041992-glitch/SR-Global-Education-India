import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star, MapPin } from 'lucide-react'

const testimonials = [
  {
    name: 'Priya Mehta',
    location: 'Mumbai, Maharashtra',
    university: 'University of Santo Tomas, Philippines',
    course: 'MBBS — 3rd Year',
    rating: 5,
    text: "SR Global Education transformed my career trajectory. After missing the NEET cutoff by a narrow margin, I was devastated. Within 3 months of consulting SR Global, I had a seat confirmed at UST Philippines. The entire process — visa, accommodation, pre-departure — was handled with complete professionalism. Two years on, I\'m thriving and so grateful.",
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
  },
  {
    name: 'Arjun Sharma',
    location: 'Jaipur, Rajasthan',
    university: 'Tashkent Medical Academy, Uzbekistan',
    course: 'MBBS — 2nd Year',
    rating: 5,
    text: "The counselors at SR Global are genuinely invested in your future. They helped me compare over 12 universities across 4 countries and gave me a completely honest assessment — no sales pitch. The fees transparency was remarkable. I\'m now in my second year in Tashkent and the education quality is outstanding. Highly recommend.",
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  },
  {
    name: 'Sneha Krishnan',
    location: 'Chennai, Tamil Nadu',
    university: 'Kazakh National Medical University',
    course: 'MBBS — 4th Year',
    rating: 5,
    text: "I was skeptical about studying in Kazakhstan initially — the cultural shift seemed daunting. SR Global arranged a virtual campus tour, connected me with current students, and walked my parents through every safety concern. Four years later, I\'m in my clinical rotation and absolutely love it here. Kazakhstan is underrated!",
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80',
  },
  {
    name: 'Ravi Patel',
    location: 'Ahmedabad, Gujarat',
    university: 'Tbilisi State Medical University, Georgia',
    course: 'MBBS — 1st Year',
    rating: 5,
    text: "From inquiry to landing in Tbilisi took exactly 67 days. SR Global's efficiency is unmatched. My visa was approved on the first attempt, my admission letter arrived within 2 weeks, and there was a team member literally waiting at the airport to receive me. This is the kind of premium service I didn't expect at these price points.",
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
  },
  {
    name: 'Ananya Singh',
    location: 'Lucknow, Uttar Pradesh',
    university: "I.M. Sechenov University, Russia",
    course: 'MBBS — 5th Year (Graduating)',
    rating: 5,
    text: "I\'m completing my final year at Sechenov — one of Russia's most prestigious medical schools. SR Global's guidance on NMC compliance and FMGE preparation was invaluable from day one. My batch of 8 students placed through them has a 100% FMGE pass rate so far. The after-enrollment support is just as strong as the admission process.",
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&q=80',
  },
]

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.05 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [])

  const t = testimonials[current]

  return (
    <section id="testimonials" className="py-24 bg-[#F9F7F2] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[#D4AF37]/6 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-[#0B1F3A]/5 blur-3xl" />
      </div>

      <div ref={ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? 'revealed' : ''}`}>
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="section-label">Student Stories</span>
            <div className="gold-line" />
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Lives We've{' '}
            <span className="italic text-[#D4AF37]">Transformed</span>
          </h2>
          <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
            Real students. Real journeys. Hear directly from the doctors we helped shape.
          </p>
        </div>

        {/* Main testimonial */}
        <div className="grid lg:grid-cols-5 gap-8 items-center mb-10">
          {/* Student image */}
          <div className="lg:col-span-2 flex flex-col items-center">
            <div className="relative">
              <div className="w-56 h-56 rounded-full overflow-hidden border-4 border-[#D4AF37]/30 shadow-2xl">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover transition-all duration-500"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#D4AF37] rounded-xl px-4 py-2 shadow-lg">
                <div className="flex items-center gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-[#0B1F3A]" fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>

            <div className="text-center mt-8">
              <h4
                className="font-bold text-[#0B1F3A] text-xl"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {t.name}
              </h4>
              <div className="flex items-center justify-center gap-1.5 mt-1 mb-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="text-[#64748B] text-sm">{t.location}</span>
              </div>
              <span className="chip bg-[#0B1F3A] text-white">{t.course}</span>
              <div className="text-[#64748B] text-xs mt-2">{t.university}</div>
            </div>
          </div>

          {/* Quote */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-lg border border-[#EDE9E0] relative">
              <Quote className="w-12 h-12 text-[#D4AF37]/30 mb-6" fill="currentColor" />
              <p
                className="text-[#0B1F3A]/80 text-lg leading-relaxed italic"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                "{t.text}"
              </p>
              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#EDE9E0]">
                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={`transition-all duration-300 rounded-full ${
                        i === current
                          ? 'w-8 h-2.5 bg-[#D4AF37]'
                          : 'w-2.5 h-2.5 bg-[#D4AF37]/30 hover:bg-[#D4AF37]/60'
                      }`}
                      aria-label={`Go to testimonial ${i + 1}`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={prev}
                    className="w-10 h-10 rounded-full border border-[#EDE9E0] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 flex items-center justify-center transition-all duration-200"
                  >
                    <ChevronLeft className="w-5 h-5 text-[#0B1F3A]" />
                  </button>
                  <button
                    onClick={next}
                    className="w-10 h-10 rounded-full bg-[#D4AF37] hover:bg-[#b8962e] flex items-center justify-center transition-all duration-200 shadow-md"
                  >
                    <ChevronRight className="w-5 h-5 text-[#0B1F3A]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mini testimonial preview row */}
        <div className="grid grid-cols-5 gap-3">
          {testimonials.map((t2, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`flex flex-col items-center p-3 rounded-2xl transition-all duration-300 ${
                i === current
                  ? 'bg-[#0B1F3A] shadow-lg'
                  : 'bg-white border border-[#EDE9E0] hover:border-[#D4AF37]/40'
              }`}
            >
              <img
                src={t2.image}
                alt={t2.name}
                className="w-10 h-10 rounded-full object-cover mb-2"
              />
              <span
                className={`text-xs font-semibold text-center leading-tight ${
                  i === current ? 'text-white' : 'text-[#0B1F3A]'
                }`}
              >
                {t2.name.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

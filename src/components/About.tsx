import { useEffect, useRef, useState } from 'react'
import { CheckCircle, Target, Lightbulb, TrendingUp } from 'lucide-react'

const milestones = [
  { year: '2010', event: 'SR Global Education founded in New Delhi' },
  { year: '2013', event: 'First 100 students successfully placed in Philippines' },
  { year: '2016', event: 'Expanded to Central Asia — Kazakhstan & Uzbekistan' },
  { year: '2019', event: 'Reached 2,000+ successful student placements' },
  { year: '2022', event: 'Launched dedicated visa assistance & pre-departure support' },
  { year: '2024', event: '5,000+ students placed across 20+ countries' },
]

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To empower every Indian student with access to world-class medical education through transparent guidance, end-to-end support, and trusted university partnerships.',
  },
  {
    icon: Lightbulb,
    title: 'Our Vision',
    text: 'A world where geography is no barrier to medical excellence — where every aspiring doctor finds their path to a fulfilling global healthcare career.',
  },
  {
    icon: TrendingUp,
    title: 'Our Promise',
    text: 'Complete admission transparency, zero hidden fees, and unwavering support from your first consultation to your first day in the lecture hall.',
  },
]

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

export function About() {
  const { ref, visible } = useReveal()

  return (
    <section id="about" className="py-24 bg-[#F9F7F2] relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#0B1F3A]/5 blur-3xl pointer-events-none" />

      <div ref={ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? 'revealed' : ''}`}>
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="section-label">About Us</span>
            <div className="gold-line" />
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Shaping Global Medical{' '}
            <span className="italic text-[#D4AF37]">Careers</span>
          </h2>
          <p className="text-lg text-[#64748B] max-w-3xl mx-auto leading-relaxed">
            SR Global Education is India's premier medical admission consultancy, dedicated to guiding aspiring doctors toward internationally recognized medical degrees at affordable costs — with zero compromise on quality.
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left: Image + founder card */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700&q=80"
                alt="Students in consultation"
                className="w-full h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/50 to-transparent" />
            </div>

            {/* Founder-style card */}
            <div className="absolute -bottom-8 -right-4 bg-white rounded-2xl p-6 shadow-2xl max-w-[240px] border border-[#EDE9E0]">
              <div className="w-12 h-12 rounded-full bg-[#D4AF37]/15 flex items-center justify-center mb-3">
                <CheckCircle className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <p className="text-[#0B1F3A] font-bold text-sm">Saurav Rawat, Founder</p>
              <p className="text-[#64748B] text-xs mt-1 leading-snug">
                "Every student deserves a fair shot at their medical dream — regardless of their NEET rank."
              </p>
            </div>

            {/* Gold accent bar */}
            <div className="absolute -left-4 top-12 w-2 h-40 bg-gradient-to-b from-[#D4AF37] to-[#D4AF37]/20 rounded-full" />
          </div>

          {/* Right: Mission, Vision, Promise */}
          <div className="space-y-6">
            {values.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-[#EDE9E0] hover:shadow-lg hover:border-[#D4AF37]/30 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0B1F3A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37] transition-colors duration-300">
                    <Icon className="w-5 h-5 text-[#D4AF37] group-hover:text-[#0B1F3A] transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0B1F3A] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {title}
                    </h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">{text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h3
            className="text-3xl font-bold text-[#0B1F3A] text-center mb-12"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our Journey
          </h3>
          <div className="relative">
            {/* Horizontal line for desktop */}
            <div className="hidden md:block absolute top-6 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-4">
              {milestones.map((m, i) => (
                <div key={m.year} className="text-center relative">
                  <div className="flex justify-center mb-4">
                    <div
                      className="timeline-dot w-12 h-12 rounded-full flex items-center justify-center text-xs font-bold z-10 relative"
                      style={{
                        background: i % 2 === 0
                          ? 'linear-gradient(135deg, #D4AF37, #b8962e)'
                          : '#0B1F3A',
                        color: i % 2 === 0 ? '#0B1F3A' : '#D4AF37',
                      }}
                    >
                      {m.year.slice(2)}
                    </div>
                  </div>
                  <div className="text-[#D4AF37] font-bold text-sm mb-1">{m.year}</div>
                  <p className="text-[#64748B] text-xs leading-snug">{m.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

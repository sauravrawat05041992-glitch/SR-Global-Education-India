import { ArrowRight, Play, Globe, Users, Building2, Award } from 'lucide-react'

const stats = [
  { icon: Users, value: '5,000+', label: 'Students Placed' },
  { icon: Globe, value: '20+', label: 'Countries' },
  { icon: Building2, value: '100+', label: 'Partner Universities' },
  { icon: Award, value: '98%', label: 'Visa Success' },
]

export function Hero() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden hero-bg noise-overlay">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gold accent circles */}
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full border border-[#D4AF37]/8 animate-[spin_60s_linear_infinite]" />
        <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] rounded-full border border-[#D4AF37]/12 animate-[spin_40s_linear_infinite_reverse]" />
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#132D5E]/60 blur-3xl" />

        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#D4AF37]/40"
            style={{
              left: `${15 + i * 11}%`,
              top: `${20 + (i % 3) * 25}%`,
              animation: `wave ${3 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}

        {/* World map SVG */}
        <div className="absolute right-0 top-0 w-full h-full opacity-5">
          <svg viewBox="0 0 1000 500" className="w-full h-full" fill="none">
            <text x="50" y="250" fontSize="8" fill="#D4AF37" opacity="0.5">
              {/* Simplified world map dots pattern */}
            </text>
            {/* Grid pattern for world map feel */}
            {[...Array(20)].map((_, row) =>
              [...Array(40)].map((_, col) => (
                <circle
                  key={`${row}-${col}`}
                  cx={col * 25 + 12}
                  cy={row * 25 + 12}
                  r="1"
                  fill="#D4AF37"
                  opacity={Math.random() > 0.7 ? '0.6' : '0.15'}
                />
              ))
            )}
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            {/* Label */}
            <div className="flex items-center gap-3 mb-6 animate-float-up">
              <div className="gold-line" />
              <span className="section-label">Trusted Since 2010</span>
            </div>

            {/* Headline */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 animate-float-up delay-100"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Your Gateway to{' '}
              <span className="italic text-[#D4AF37]">Global Medical</span>{' '}
              Education
            </h1>

            <p className="text-lg text-white/70 leading-relaxed mb-8 max-w-xl animate-float-up delay-200" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Study MBBS & Healthcare Courses Abroad with Trusted International Admission Experts.
              Helping Indian students build world-class medical careers since 2010.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-14 animate-float-up delay-300">
              <button
                onClick={() => handleNav('#contact')}
                className="btn-gold text-[#0B1F3A] font-bold px-8 py-4 rounded-xl text-base flex items-center gap-2 shadow-2xl"
              >
                Apply Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleNav('#contact')}
                className="flex items-center gap-3 text-white border border-white/20 hover:border-white/50 backdrop-blur-sm px-8 py-4 rounded-xl text-base font-semibold transition-all duration-300 hover:bg-white/5"
              >
                <div className="w-9 h-9 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-[#D4AF37] ml-0.5" fill="currentColor" />
                </div>
                Free Counseling
              </button>
            </div>

            {/* Floating Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-float-up delay-400">
              {stats.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="glass-card rounded-2xl p-4 text-center group hover:bg-white/12 transition-all duration-300"
                >
                  <Icon className="w-5 h-5 text-[#D4AF37] mx-auto mb-2" />
                  <div
                    className="text-2xl font-bold text-white"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {value}
                  </div>
                  <div className="text-white/60 text-xs font-medium mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="hidden lg:flex justify-center items-center relative animate-float-up delay-300">
            <div className="relative w-full max-w-md">
              {/* Main image card */}
              <div className="relative rounded-3xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
                <img
                  src="https://images.unsplash.com/photo-1576091160550-2173e7f8ceee?w=700&q=80"
                  alt="Medical students abroad"
                  className="w-full h-[460px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/60 via-transparent to-transparent" />

                {/* Overlay card */}
                <div className="absolute bottom-6 left-6 right-6 glass-card rounded-2xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-[#0B1F3A]" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm">WHO & NMC Recognized</div>
                      <div className="text-white/60 text-xs">All partner universities are globally accredited</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-6 -right-6 glass-card rounded-2xl p-4 shadow-xl">
                <div className="text-center">
                  <div className="text-[#D4AF37] font-bold text-2xl" style={{ fontFamily: 'Playfair Display, serif' }}>
                    15+
                  </div>
                  <div className="text-white text-xs font-medium">Years of<br />Excellence</div>
                </div>
              </div>

              {/* Country flags floating */}
              <div className="absolute -left-8 top-1/3 glass-card rounded-xl p-3 shadow-xl">
                <div className="flex gap-1.5">
                  {['ph', 'kz', 'uz', 'id', 'ru'].map((code) => (
                    <img
                      key={code}
                      src={`https://flagcdn.com/32x24/${code}.png`}
                      alt={code}
                      className="w-7 h-5 rounded flag-img"
                    />
                  ))}
                </div>
                <div className="text-white/70 text-xs mt-2 text-center">& 15+ more</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
          <path d="M0,0 C360,80 1080,0 1440,60 L1440,80 L0,80 Z" fill="#F9F7F2" />
        </svg>
      </div>
    </section>
  )
}

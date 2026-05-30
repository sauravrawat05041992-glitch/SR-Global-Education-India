import { useEffect, useRef, useState } from 'react'
import { MessageCircle, BookOpen, FileText, CheckSquare, CreditCard, Plane, GraduationCap } from 'lucide-react'

const steps = [
  {
    icon: MessageCircle,
    step: '01',
    title: 'Free Counseling',
    description: 'Schedule a free 1-on-1 session with our senior advisors. We assess your profile, budget, and career goals to identify the best-fit countries and universities.',
    duration: 'Day 1–3',
  },
  {
    icon: BookOpen,
    step: '02',
    title: 'University Selection',
    description: 'Based on your profile, we shortlist 3–5 universities across your preferred countries with detailed comparisons of fees, ranking, facilities, and NMC status.',
    duration: 'Day 4–7',
  },
  {
    icon: FileText,
    step: '03',
    title: 'Documentation',
    description: 'We provide a complete document checklist and guide you through preparing every document — certificates, photos, medical reports, and SOP — with zero errors.',
    duration: 'Day 8–15',
  },
  {
    icon: CheckSquare,
    step: '04',
    title: 'Admission Letter',
    description: 'We submit your application directly to the university administration. Most students receive their official admission offer letter within 7–14 business days.',
    duration: 'Day 16–30',
  },
  {
    icon: CreditCard,
    step: '05',
    title: 'Visa Processing',
    description: 'Our dedicated visa team prepares your application with precision. We have a 98% first-attempt visa approval rate across all partner countries.',
    duration: 'Day 31–55',
  },
  {
    icon: Plane,
    step: '06',
    title: 'Travel Assistance',
    description: 'We assist with flight booking, forex guidance, and connect you with our local team in your destination country who meets you at the airport.',
    duration: 'Day 56–65',
  },
  {
    icon: GraduationCap,
    step: '07',
    title: 'University Enrollment',
    description: 'Our on-ground partners guide you through university registration, hostel setup, orientation, and local SIM card & banking — so you hit the ground running.',
    duration: 'Day 66–75',
  },
]

export function AdmissionProcess() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.05 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="process" className="py-24 bg-[#0B1F3A] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-[#132D5E]/50 blur-3xl" />
      </div>

      <div ref={ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? 'revealed' : ''}`}>
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="section-label">How It Works</span>
            <div className="gold-line" />
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Your Admission{' '}
            <span className="italic text-[#D4AF37]">Journey</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            A fully guided, 7-step process from your first consultation to your first day of classes — typically completed in 60–75 days.
          </p>
        </div>

        {/* Steps layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Step list */}
          <div className="space-y-3">
            {steps.map((s, i) => {
              const Icon = s.icon
              const isActive = i === activeStep
              return (
                <button
                  key={s.step}
                  onClick={() => setActiveStep(i)}
                  className={`w-full text-left flex items-center gap-4 p-5 rounded-2xl transition-all duration-300 ${
                    isActive
                      ? 'bg-white/10 border border-[#D4AF37]/40'
                      : 'border border-white/5 hover:bg-white/5 hover:border-white/15'
                  }`}
                >
                  {/* Step number */}
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      isActive ? 'bg-[#D4AF37]' : 'bg-white/5'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-[#0B1F3A]' : 'text-white/40'}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-0.5">
                      <span className={`text-xs font-bold tracking-widest ${isActive ? 'text-[#D4AF37]' : 'text-white/30'}`}>
                        STEP {s.step}
                      </span>
                      <span className={`text-xs ${isActive ? 'text-[#D4AF37]/70' : 'text-white/20'}`}>
                        {s.duration}
                      </span>
                    </div>
                    <div className={`font-bold ${isActive ? 'text-white' : 'text-white/60'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
                      {s.title}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right: Active step detail */}
          <div className="lg:sticky lg:top-24">
            <div className="bg-white/6 border border-white/10 rounded-3xl p-8 lg:p-10">
              {(() => {
                const s = steps[activeStep]
                const Icon = s.icon
                return (
                  <>
                    <div className="w-16 h-16 rounded-2xl bg-[#D4AF37] flex items-center justify-center mb-6 shadow-lg">
                      <Icon className="w-8 h-8 text-[#0B1F3A]" />
                    </div>
                    <div className="text-[#D4AF37]/60 text-sm font-bold tracking-widest mb-2">STEP {s.step}</div>
                    <h3
                      className="text-3xl font-bold text-white mb-4"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      {s.title}
                    </h3>
                    <p className="text-white/70 text-lg leading-relaxed mb-8">
                      {s.description}
                    </p>
                    <div className="flex items-center gap-3 p-4 bg-[#D4AF37]/10 rounded-xl border border-[#D4AF37]/20">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                      <span className="text-[#D4AF37] text-sm font-semibold">{s.duration}</span>
                      <span className="text-white/40 text-sm">— typical timeline</span>
                    </div>

                    {/* Progress dots */}
                    <div className="flex gap-2 mt-6">
                      {steps.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setActiveStep(i)}
                          className={`transition-all duration-300 rounded-full h-1.5 ${
                            i === activeStep
                              ? 'w-8 bg-[#D4AF37]'
                              : i < activeStep
                              ? 'w-4 bg-[#D4AF37]/40'
                              : 'w-4 bg-white/15'
                          }`}
                          aria-label={`Step ${i + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )
              })()}
            </div>

            <div className="mt-6 text-center">
              <button
                onClick={() => {
                  const el = document.querySelector('#contact')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-gold text-[#0B1F3A] font-bold px-8 py-4 rounded-xl shadow-xl w-full"
              >
                Start Your Journey Today
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Clock, Users, Stethoscope, Heart, Pill, Activity, Eye, Microscope, ArrowRight } from 'lucide-react'

const courses = [
  {
    icon: Stethoscope,
    name: 'MBBS',
    fullName: 'Bachelor of Medicine & Surgery',
    duration: '5.5 – 6 Years',
    eligibility: '50% in PCB + NEET qualified',
    scope: 'Doctor, Specialist, Researcher',
    color: 'bg-blue-50 text-blue-700 border-blue-100',
    iconBg: 'bg-blue-600',
    popular: true,
  },
  {
    icon: Heart,
    name: 'Nursing',
    fullName: 'Bachelor of Science in Nursing',
    duration: '4 Years',
    eligibility: '45% in PCB',
    scope: 'RN, Nurse Manager, Specialist',
    color: 'bg-rose-50 text-rose-700 border-rose-100',
    iconBg: 'bg-rose-500',
  },
  {
    icon: Eye,
    name: 'BDS',
    fullName: 'Bachelor of Dental Surgery',
    duration: '5 Years',
    eligibility: '50% in PCB + NEET qualified',
    scope: 'Dentist, Orthodontist, Surgeon',
    color: 'bg-violet-50 text-violet-700 border-violet-100',
    iconBg: 'bg-violet-600',
  },
  {
    icon: Pill,
    name: 'Pharmacy',
    fullName: 'Bachelor of Pharmacy (B.Pharm)',
    duration: '4 Years',
    eligibility: '50% in PCB/PCM',
    scope: 'Pharmacist, Clinical Researcher',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    iconBg: 'bg-emerald-600',
  },
  {
    icon: Activity,
    name: 'Physiotherapy',
    fullName: 'Bachelor of Physiotherapy (BPT)',
    duration: '4.5 Years',
    eligibility: '45% in PCB',
    scope: 'Physiotherapist, Sports Rehab',
    color: 'bg-amber-50 text-amber-700 border-amber-100',
    iconBg: 'bg-amber-500',
  },
  {
    icon: Microscope,
    name: 'Public Health',
    fullName: 'MPH / Public Health Sciences',
    duration: '2 Years (PG)',
    eligibility: 'MBBS or equivalent',
    scope: 'Health Policy, Epidemiology',
    color: 'bg-teal-50 text-teal-700 border-teal-100',
    iconBg: 'bg-teal-600',
  },
  {
    icon: Stethoscope,
    name: 'MD / MS Programs',
    fullName: 'Doctor of Medicine / Surgery',
    duration: '3 Years (PG)',
    eligibility: 'MBBS or equivalent degree',
    scope: 'Specialist Doctor, Academic',
    color: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    iconBg: 'bg-indigo-700',
    popular: true,
  },
  {
    icon: Heart,
    name: 'Allied Health Sciences',
    fullName: 'Medical Lab, Radiology & More',
    duration: '3 – 4 Years',
    eligibility: '45% in PCB',
    scope: 'Medical Technician, Radiographer',
    color: 'bg-orange-50 text-orange-700 border-orange-100',
    iconBg: 'bg-orange-500',
  },
]

export function Courses() {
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
    <section id="courses" className="py-24 bg-[#0B1F3A] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#D4AF37]/10 to-transparent" />
      </div>

      <div ref={ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? 'revealed' : ''}`}>
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="section-label">Programs Offered</span>
            <div className="gold-line" />
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Medical & Healthcare{' '}
            <span className="italic text-[#D4AF37]">Courses</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            From undergraduate MBBS to postgraduate MD programs — we guide you through the full spectrum of international healthcare education.
          </p>
        </div>

        {/* Courses grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {courses.map(({ icon: Icon, name, fullName, duration, eligibility, scope, iconBg, popular }) => (
            <div
              key={name}
              className="group relative bg-white/5 hover:bg-white/10 border border-white/8 hover:border-[#D4AF37]/40 rounded-2xl p-6 transition-all duration-400 cursor-pointer premium-card"
            >
              {popular && (
                <div className="absolute -top-3 left-4">
                  <span className="chip bg-[#D4AF37] text-[#0B1F3A] shadow-lg">Popular</span>
                </div>
              )}

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>

              <h3
                className="font-bold text-white text-xl mb-1"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {name}
              </h3>
              <p className="text-white/50 text-xs mb-4">{fullName}</p>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="text-white/70 text-xs">{duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="text-white/70 text-xs">{eligibility}</span>
                </div>
                <div className="flex items-start gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <span className="text-white/70 text-xs">{scope}</span>
                </div>
              </div>

              {/* Hover CTA */}
              <div className="mt-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={() => {
                    const el = document.querySelector('#contact')
                    if (el) el.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="w-full py-2 rounded-lg text-xs font-bold bg-[#D4AF37] text-[#0B1F3A] transition-all duration-200"
                >
                  Apply for {name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 5000, suffix: '+', label: 'Students Placed', sublabel: 'Across 20+ countries' },
  { value: 100, suffix: '+', label: 'Partner Universities', sublabel: 'NMC/WHO recognized' },
  { value: 20, suffix: '+', label: 'Countries', sublabel: 'Global destinations' },
  { value: 98, suffix: '%', label: 'Visa Success Rate', sublabel: 'First-attempt approvals' },
  { value: 15, suffix: '+', label: 'Years of Experience', sublabel: 'Trusted since 2010' },
  { value: 100, suffix: '%', label: 'Transparency', sublabel: 'Zero hidden charges' },
]

function AnimatedCounter({ end, suffix, running }: { end: number; suffix: string; running: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!running) return
    const duration = 2200
    const start = performance.now()

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * end))
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [running, end])

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setRunning(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #D4AF37 0%, #c9a22e 30%, #b8962e 60%, #D4AF37 100%)',
          backgroundSize: '200% 200%',
          animation: 'gradient-shift 8s ease infinite',
        }}
      />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 30px, rgba(0,0,0,0.05) 30px, rgba(0,0,0,0.05) 60px)',
        }} />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className="text-4xl font-bold text-[#0B1F3A] mb-3"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Proven Results, Measured in Lives Changed
          </h2>
          <p className="text-[#0B1F3A]/60 text-lg">Numbers that speak for themselves</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map(({ value, suffix, label, sublabel }) => (
            <div
              key={label}
              className="text-center bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30 hover:bg-white/30 transition-all duration-300"
            >
              <div
                className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mb-2"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                <AnimatedCounter end={value} suffix={suffix} running={running} />
              </div>
              <div className="font-bold text-[#0B1F3A] text-sm mb-1">{label}</div>
              <div className="text-[#0B1F3A]/50 text-xs">{sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

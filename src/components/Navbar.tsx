'use client'
import { useEffect, useState } from 'react'
import { Menu, X, ChevronDown, GraduationCap } from 'lucide-react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Countries', href: '#countries' },
  { label: 'Universities', href: '#universities' },
  { label: 'Courses', href: '#courses' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0B1F3A] shadow-[0_4px_40px_rgba(0,0,0,0.3)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-3">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center gap-3 group"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            >
              <img src="/logo.png" alt="SR Global Education" className="h-10 w-auto rounded-md shadow-md" />
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="nav-link text-white/80 hover:text-white text-sm font-medium transition-colors duration-200"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={() => handleNav('#contact')}
                className="text-[#D4AF37] border border-[#D4AF37]/40 hover:border-[#D4AF37] text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-300 hover:bg-[#D4AF37]/10"
              >
                Free Counseling
              </button>
              <button
                onClick={() => handleNav('#contact')}
                className="btn-gold text-[#0B1F3A] text-sm font-bold px-6 py-2.5 rounded-lg shadow-lg"
              >
                Apply Now
              </button>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`lg:hidden transition-all duration-400 overflow-hidden ${
            mobileOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-[#0B1F3A] border-t border-white/10 px-4 py-6 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="block w-full text-left text-white/80 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 space-y-3">
              <button
                onClick={() => handleNav('#contact')}
                className="w-full text-[#D4AF37] border border-[#D4AF37]/40 text-sm font-semibold px-5 py-3 rounded-lg hover:bg-[#D4AF37]/10 transition-all"
              >
                Free Counseling
              </button>
              <button
                onClick={() => handleNav('#contact')}
                className="w-full btn-gold text-[#0B1F3A] text-sm font-bold px-5 py-3 rounded-lg"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

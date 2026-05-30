import { GraduationCap, Phone, Mail, MapPin, Facebook, Instagram, Youtube, Twitter, ArrowRight } from 'lucide-react'
import { useState } from 'react'

const footerLinks = {
  'Quick Links': [
    { label: 'About SR Global', href: '#about' },
    { label: 'Countries We Serve', href: '#countries' },
    { label: 'Top Universities', href: '#universities' },
    { label: 'Courses', href: '#courses' },
    { label: 'Admission Process', href: '#process' },
    { label: 'Why Choose Us', href: '#why-us' },
  ],
  'Popular Destinations': [
    { label: 'MBBS in Philippines', href: '#countries' },
    { label: 'MBBS in Kazakhstan', href: '#countries' },
    { label: 'MBBS in Uzbekistan', href: '#countries' },
    { label: 'MBBS in Russia', href: '#countries' },
    { label: 'MBBS in Georgia', href: '#countries' },
    { label: 'MBBS in Indonesia', href: '#countries' },
  ],
  'Our Services': [
    { label: 'Free Counseling', href: '#contact' },
    { label: 'Visa Assistance', href: '#why-us' },
    { label: 'Scholarship Guidance', href: '#why-us' },
    { label: 'Document Support', href: '#process' },
    { label: 'Airport Pickup', href: '#why-us' },
    { label: '24/7 Student Support', href: '#why-us' },
  ],
}

const social = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Twitter, href: '#', label: 'Twitter' },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleNav = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && /\S+@\S+\.\S+/.test(email)) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer className="bg-[#060f1d] border-t border-white/5">
      {/* Newsletter */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3
                className="text-xl font-bold text-white mb-1"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Stay Updated with Latest Admissions
              </h3>
              <p className="text-white/50 text-sm">Get intake alerts, scholarship news, and student success stories.</p>
            </div>
            {subscribed ? (
              <div className="flex items-center gap-2 text-[#D4AF37] font-semibold">
                <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                </div>
                You're subscribed! Thank you.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-3 w-full md:w-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="input-gold flex-1 md:w-64 bg-white/6 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm"
                />
                <button
                  type="submit"
                  className="btn-gold text-[#0B1F3A] font-bold px-6 py-3 rounded-xl flex items-center gap-2 whitespace-nowrap"
                >
                  Subscribe
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img src="/logo.png" alt="SR Global Education" className="h-10 w-auto rounded-md shadow-md" />
              <div>
                <div className="text-white font-bold text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
                  SR Global Education
                </div>
                <div className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.2em] uppercase">
                  Your Gateway to Global Medicine
                </div>
              </div>
            </div>

            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              India's most trusted medical admission consultancy. Helping aspiring doctors reach world-class universities since 2010.
            </p>

            {/* Contact brief */}
            <div className="space-y-3 mb-6">
              <a href="tel:+919251237138" className="flex items-center gap-2.5 text-white/50 hover:text-[#D4AF37] transition-colors text-sm group">
                <Phone className="w-4 h-4 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                +91 9251237138
              </a>
              <a href="mailto:srglobaleducationofficial@gmail.com" className="flex items-center gap-2.5 text-white/50 hover:text-[#D4AF37] transition-colors text-sm group">
                <Mail className="w-4 h-4 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                srglobaleducationofficial@gmail.com
              </a>
              <div className="flex items-start gap-2.5 text-white/50 text-sm">
                <MapPin className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                Rishikesh, India
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-3">
              {social.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center text-white/40 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleNav(link.href)}
                      className="text-white/40 hover:text-[#D4AF37] text-sm transition-colors duration-200 text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} SR Global Education. All rights reserved.
          </p>
          <div className="flex gap-6">
            <button className="text-white/30 hover:text-white/60 text-sm transition-colors">Privacy Policy</button>
            <button className="text-white/30 hover:text-white/60 text-sm transition-colors">Terms of Service</button>
            <button className="text-white/30 hover:text-white/60 text-sm transition-colors">Disclaimer</button>
          </div>
        </div>
      </div>
    </footer>
  )
}

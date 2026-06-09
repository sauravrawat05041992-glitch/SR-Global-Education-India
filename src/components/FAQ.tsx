import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Is an MBBS from Philippines/Kazakhstan/Uzbekistan/Kyrgyzstan valid in India?',
    a: 'Yes — provided the university is listed in the NMC (National Medical Commission) approved list and you qualify the FMGE (Foreign Medical Graduates Examination) / NEXT exam after returning to India. SR Global only partners with NMC-listed universities, ensuring your degree is fully valid for practice in India.',
  },
  {
    q: 'What is the minimum NEET score required for MBBS abroad?',
    a: 'The minimum NEET percentile required is the qualifying percentile set by NMC — typically 50th percentile for general category and 40th for SC/ST. However, the actual NEET score matters only for Indian college admissions. For abroad admissions, universities have their own academic eligibility criteria (typically 50%+ in PCB in Class 12). SR Global can help students with varying NEET scores find the right university.',
  },
  {
    q: 'What are the total costs including living expenses?',
    a: 'Total costs vary by country: Philippines ($5,000–$8,000/yr all-inclusive), Kazakhstan ($6,000–$9,000/yr), Uzbekistan ($5,500–$7,500/yr), Russia ($7,000–$10,000/yr). These estimates cover tuition, hostel, food, and basic living expenses. SR Global provides a detailed, transparent cost breakdown for your specific choice — no surprises.',
  },
  {
    q: 'How safe are these countries for Indian students?',
    a: 'Our partner destinations — Philippines, Kazakhstan, Uzbekistan,Kyrgyzstan, Georgia, Nepal — all have large, established Indian student communities and are generally very safe for Indian students. We have local ground teams and student welfare officers in each country. We conduct regular safety briefings and maintain 24/7 emergency support lines.',
  },
  {
    q: 'What scholarships are available for medical students abroad?',
    a: 'Several universities offer merit scholarships ranging from 10–30% fee reduction. Kazakhstan and Uzbekistan also offer partial government scholarships for international students. Additionally, some Indian state governments provide financial assistance for students studying MBBS abroad. SR Global\'s scholarship counselors identify all available schemes for your profile.',
  },
  {
    q: 'What is the hostel and accommodation situation?',
    a: 'All our partner universities offer on-campus or affiliated hostel facilities. We personally inspect and approve all hostel facilities before recommending them. Hostels typically include furnished rooms, Wi-Fi, mess (with Indian food options in most locations), 24-hour security, and laundry facilities. Monthly hostel costs range from $80–$200 depending on the country.',
  },
  {
    q: 'What documents are required for MBBS abroad application?',
    a: 'Typical documents include: Class 10 & 12 mark sheets and certificates, NEET scorecard, passport (minimum 2 years validity), birth certificate, 8–10 passport size photos, medical fitness certificate, gap year affidavit (if applicable), and bank statement or income proof for visa. SR Global provides a complete, personalized document checklist.',
  },
  {
    q: 'How long does the entire admission process take?',
    a: 'The typical timeline from your first consultation to boarding your flight is 60–90 days. This includes university selection (1–2 weeks), document preparation (2 weeks), admission letter receipt (1–2 weeks), and visa processing (3–6 weeks). SR Global has a dedicated timeline tracking system to ensure deadlines are never missed.',
  },
]

export function FAQ() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.05 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="faq" className="py-24 bg-[#F9F7F2] relative overflow-hidden">
      <div ref={ref} className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? 'revealed' : ''}`}>
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="section-label">Common Questions</span>
            <div className="gold-line" />
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Frequently Asked{' '}
            <span className="italic text-[#D4AF37]">Questions</span>
          </h2>
          <p className="text-lg text-[#64748B]">
            Everything you and your family need to know before making this important decision.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#0B1F3A] border-[#D4AF37]/30 shadow-lg'
                    : 'bg-white border-[#EDE9E0] hover:border-[#D4AF37]/30 shadow-sm'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`font-semibold text-base ${isOpen ? 'text-white' : 'text-[#0B1F3A]'}`}
                    style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  >
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-300 ${
                      isOpen ? 'bg-[#D4AF37] rotate-180' : 'bg-[#F9F7F2] border border-[#EDE9E0]'
                    }`}
                  >
                    <ChevronDown className={`w-4 h-4 ${isOpen ? 'text-[#0B1F3A]' : 'text-[#64748B]'}`} />
                  </div>
                </button>

                <div
                  className="accordion-content"
                  style={{ maxHeight: isOpen ? '400px' : '0px', opacity: isOpen ? 1 : 0 }}
                >
                  <div className="px-6 pb-6">
                    <div className="h-px bg-[#D4AF37]/20 mb-4" />
                    <p className="text-white/70 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-10 text-center">
          <p className="text-[#64748B] mb-4">Can't find the answer you're looking for?</p>
          <button
            onClick={() => {
              const el = document.querySelector('#contact')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn-gold text-[#0B1F3A] font-bold px-8 py-3 rounded-xl shadow-lg"
          >
            Ask Our Counselors
          </button>
        </div>
      </div>
    </section>
  )
}

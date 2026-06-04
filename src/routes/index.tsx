import { createFileRoute } from '@tanstack/react-router'

import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Stats } from '../components/Stats'
import { About } from '../components/About'
import { Countries } from '../components/Countries'
import { Courses } from '../components/Courses'
import { Universities } from '../components/Universities'
import { WhyChooseUs } from '../components/WhyChooseUs'
import { AdmissionProcess } from '../components/AdmissionProcess'
import { Testimonials } from '../components/Testimonials'
import { FAQ } from '../components/FAQ'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Countries />
      <Courses />
      <Universities />
      <WhyChooseUs />
      <AdmissionProcess />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </>
  )
}
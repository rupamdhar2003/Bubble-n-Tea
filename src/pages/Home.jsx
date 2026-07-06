import PageTransition from '../components/PageTransition.jsx'
import HeroSection from '../components/Home/HeroSection.jsx'
import Ribbon from '../components/Home/Ribbon.jsx'
import BestsellersSection from '../components/Home/BestsellersSection.jsx'
import PhilosophySection from '../components/Home/PhilosophySection.jsx'
import SignatureSection from '../components/Home/SignatureSection.jsx'
import TestimonialsSection from '../components/Home/TestimonialsSection.jsx'
import VisitSection from '../components/Home/VisitSection.jsx'

export default function Home() {
  return (
    <PageTransition>
      <HeroSection />
      <Ribbon />
      <BestsellersSection />
      <PhilosophySection />
      <SignatureSection />
      <TestimonialsSection />
      <VisitSection />
    </PageTransition>
  )
}

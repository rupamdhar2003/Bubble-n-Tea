import PageTransition from '../components/PageTransition.jsx'
import AboutHeroSection from '../components/About/AboutHeroSection.jsx'
import QuoteSection from '../components/About/QuoteSection.jsx'
import ValuesSection from '../components/About/ValuesSection.jsx'
import TimelineSection from '../components/About/TimelineSection.jsx'
import AboutCTASection from '../components/About/AboutCTASection.jsx'

export default function About() {
  return (
    <PageTransition>
      <AboutHeroSection />
      <QuoteSection />
      <ValuesSection />
      <TimelineSection />
      <AboutCTASection />
    </PageTransition>
  )
}

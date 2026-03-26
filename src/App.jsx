import { useState, useEffect } from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ProductionSection from './components/ProductionSection'
import ProductsSection from './components/ProductsSection'
import AwardsSection from './components/AwardsSection'
import StoresSection from './components/StoresSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import AgeGate from './components/AgeGate'

export default function App() {
  const [ageVerified, setAgeVerified] = useState(() => {
    return sessionStorage.getItem('age_verified') === 'true'
  })

  const handleAgeVerified = () => {
    sessionStorage.setItem('age_verified', 'true')
    setAgeVerified(true)
  }

  return (
    <>
      {!ageVerified && <AgeGate onVerified={handleAgeVerified} />}
      <div style={{ display: ageVerified ? 'block' : 'none' }}>
        <Header />
        <main>
          <HeroSection />
          <AboutSection />
          <ProductionSection />
          <ProductsSection />
          <AwardsSection />
          <StoresSection />
          <ContactSection />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </>
  )
}

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Orb from '@/components/Orb'
import ScanForm from '@/components/ScanForm'
import InfinitySection from '@/components/InfinitySection'
import SystemSection from '@/components/SystemSection'
import BeforeAfterSection from '@/components/BeforeAfterSection'
import AgentsSection from '@/components/AgentsSection'
import PowersSection from '@/components/PowersSection'
import PricingSection from '@/components/PricingSection'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'
import ScrollReveal from '@/components/ScrollReveal'
import ChatbotWidget from '@/components/ChatbotWidget'

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Orb />

        <div className="scan-w rv d2">
          <div className="w">
            <ScanForm />
          </div>
        </div>

        <InfinitySection />
        <SystemSection />
        <BeforeAfterSection />
        <AgentsSection />
        <PowersSection />
        <PricingSection />
        <CTASection />
      </main>

      <Footer />

      {/* Client-side scroll reveal observer */}
      <ScrollReveal />

      {/* Floating chatbot widget */}
      <ChatbotWidget />
    </>
  )
}

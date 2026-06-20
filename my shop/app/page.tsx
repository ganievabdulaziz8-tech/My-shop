import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { SolutionsSection } from '@/components/solutions-section'
import { QuizSection } from '@/components/quiz-section'
import { TrustFooter } from '@/components/trust-footer'
import { ConsultationModal } from '@/components/consultation-modal'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <SolutionsSection />
        <QuizSection />
      </main>
      <TrustFooter />
      <ConsultationModal />
    </div>
  )
}

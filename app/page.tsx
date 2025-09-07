import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CurriculumOverview } from "@/components/curriculum-overview"
import { TeacherInfo } from "@/components/teacher-info"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <CurriculumOverview />
        <TeacherInfo />
      </main>
      <Footer />
    </div>
  )
}

import { Navbar } from './components/Navbar'
import { HeroSnapStage } from './components/HeroSnapStage'
import { ImpactStrip } from './components/ImpactStrip'
import { ExperienceTimeline } from './components/ExperienceTimeline'
import { ProjectsArmory } from './components/ProjectsArmory'
import { TechArsenal } from './components/TechArsenal'
import { ContactComms } from './components/ContactComms'
import { Footer } from './components/Footer'
import { LanguageProvider } from './i18n/LanguageContext'

export default function App() {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#06070A] text-[#F3F4F6]">
        <Navbar />
        <main>
          <HeroSnapStage />
          <ImpactStrip />
          <ExperienceTimeline />
          <ProjectsArmory />
          <TechArsenal />
          <ContactComms />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}

import { SiteNav } from "@/components/portfolio/site-nav"
import { HeroSection } from "@/components/portfolio/hero-section"
import { AboutSection } from "@/components/portfolio/about-section"
import { ExperienceSection } from "@/components/portfolio/experience-section"
import { ProjectsSection } from "@/components/portfolio/projects-section"
import { EducationSection } from "@/components/portfolio/education-section"
import { ContactSection } from "@/components/portfolio/contact-section"
import { SiteFooter } from "@/components/portfolio/site-footer"

export default function Page() {
  return (
    <main className="min-h-svh bg-background">
      <SiteNav />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}

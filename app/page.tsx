import { AdvancedHero } from "@/components/advanced-hero"
import { SkillsExpertise } from "@/components/skills-expertise"
import { FeaturedProjects } from "@/components/featured-projects"
import { CaseStudy } from "@/components/case-study"
import { DashboardShowcase } from "@/components/dashboard-showcase"
import { AIAnalytics } from "@/components/ai-analytics"
import { ExperienceTimeline } from "@/components/experience-timeline"
import { ContactCTA } from "@/components/contact-cta"

export default function Page() {
  return (
    <main className="min-h-screen">
      <AdvancedHero />
      <SkillsExpertise />
      <FeaturedProjects />
      <CaseStudy />
      <DashboardShowcase />
      <AIAnalytics />
      <ExperienceTimeline />
      <ContactCTA />
    </main>
  )
}

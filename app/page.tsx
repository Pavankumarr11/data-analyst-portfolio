import { AdvancedHero } from "@/components/advanced-hero"
import { SkillsExpertise } from "@/components/skills-expertise"
import { FeaturedProjects } from "@/components/featured-projects"
import { CaseStudy } from "@/components/case-study"
import { DashboardShowcase } from "@/components/dashboard-showcase"
import { AIAnalytics } from "@/components/ai-analytics"
import { ExperienceTimeline } from "@/components/experience-timeline"
import { ContactCTA } from "@/components/contact-cta"
import { DashboardGallery } from "@/components/dashboard-gallery"
import { BusinessImpact } from "@/components/business-impact"
import { HowIAnalyze } from "@/components/how-i-analyze"
import {DashboardWalkthrough} from "@/components/dashboard-walkthrough"
import {ToolsInAction} from "@/components/tools-in-action"
import {DecisionMakingFramework} from "@/components/decision-making-framework"




export default function Page() {
  return (
    <main className="min-h-screen">
      <AdvancedHero />
      <BusinessImpact />
      <ToolsInAction />
      <DecisionMakingFramework />
      <HowIAnalyze />
      <SkillsExpertise />
      <FeaturedProjects />
      <DashboardGallery />
      <DashboardWalkthrough />
      <CaseStudy />
      <DashboardShowcase />
      <AIAnalytics />
      <ExperienceTimeline />
      <ContactCTA />
    </main>
  )
}

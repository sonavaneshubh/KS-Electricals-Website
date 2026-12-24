import { Hero } from '../components/home/hero'
import { CompanyIntro } from '../components/home/company-intro'
import { ServicesOverview } from '../components/home/services-overview'
import { WhyChooseUs } from '../components/home/why-choose-us'
import { FeaturedProjects } from '../components/home/featured-projects'
import { WorkProcess } from '../components/home/work-process'
import { FAQs } from '../components/home/faqs'
import { FinalCTA } from '../components/home/final-cta'

export function HomePage() {
  return (
    <>
      <Hero />
      <CompanyIntro />
      <ServicesOverview />
      <WhyChooseUs />
      <FeaturedProjects />
      <WorkProcess />
      <FAQs />
      <FinalCTA />
    </>
  )
}

import { Hero } from '../components/home/hero'
import { CompanyIntro } from '../components/home/company-intro'
import { ServicesOverview } from '../components/home/services-overview'
import { WhyChooseUs } from '../components/home/why-choose-us'
import { FeaturedProjects } from '../components/home/featured-projects'
import { WorkProcess } from '../components/home/work-process'
import { FAQs } from '../components/home/faqs'
import { OurClients } from '../components/home/our-clients'
import { FinalCTA } from '../components/home/final-cta'
import { usePageMeta } from '../lib/seo'

export function HomePage() {
  usePageMeta('KS Electrical & Liaisoning Solution Nashik | Powering Your Future', 'Professional electrical engineering, Solar EPC, drawing approval, MSEDCL liaisoning and industrial electrical services in Nashik. Call 8007089908.')

  return (
    <>
      <Hero />
      <CompanyIntro />
      <ServicesOverview />
      <WhyChooseUs />
      <FeaturedProjects />
      <WorkProcess />
      <FAQs />
      <OurClients />
      <FinalCTA />
    </>
  )
}

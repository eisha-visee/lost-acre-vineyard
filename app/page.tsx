import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { Hero } from '@/components/sections/hero'
import { Welcome } from '@/components/sections/welcome'
import { Explore } from '@/components/sections/explore'
import { OurStory } from '@/components/sections/our-story'
import { InSeason } from '@/components/sections/in-season'
import { PlanYourVisit } from '@/components/sections/plan-your-visit'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Welcome />
        <Explore />
        <OurStory />
        <InSeason />
        <PlanYourVisit />
      </main>
      <SiteFooter />
    </>
  )
}

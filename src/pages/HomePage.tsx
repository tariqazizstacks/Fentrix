import { Seo } from '@/components/Seo'
import { site } from '@/config/site'
import { Hero } from '@/sections/Hero'
import { About } from '@/sections/About'
import { MissionVision } from '@/sections/MissionVision'
import { Services } from '@/sections/Services'
import { Technologies } from '@/sections/Technologies'
import { Projects } from '@/sections/Projects'
import { Founder } from '@/sections/Founder'
import { Leadership } from '@/sections/Leadership'
import { Members } from '@/sections/Members'
import { Careers } from '@/sections/Careers'
import { Contact } from '@/sections/Contact'
import { Faq } from '@/sections/Faq'

export default function HomePage() {
  return (
    <>
      <Seo title={`${site.name} | AI, Software, Security and Cloud Engineering`} description={site.description} path="/" />
      <Hero /><About /><MissionVision /><Services /><Technologies /><Projects />
      <Founder /> <Leadership /> <Members /> <Careers /> <Contact /><Faq />
    </>
  )
}

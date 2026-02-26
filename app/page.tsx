import { Hero } from '@/components/home/Hero'
import { SocialProof } from '@/components/home/SocialProof'
import { Services } from '@/components/home/Services'
import { GrowthSystem } from '@/components/home/GrowthSystem'
import { Process } from '@/components/home/Process'
import { FinalCTA } from '@/components/home/FinalCTA'

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Services />
      <GrowthSystem />
      <Process />
      <FinalCTA />
    </>
  )
}

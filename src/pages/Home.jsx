
import Hero from '../components/Hero'
import MoodCategories from '../components/MoodCategories'
import FeaturedCafes from '../components/FeaturedCafes'
import VibeSection from '../components/VibeSection'
import SurpriseSection from '../components/SurpriseSection'
import HowItWorks from '../components/HowItWorks'
import LocationBanner from '../components/LocationBanner'

function Home() {

  return (
    <main>

      <Hero />

      <LocationBanner />

      <MoodCategories />

      <FeaturedCafes />

      <VibeSection />

      <SurpriseSection />

      <HowItWorks />

    </main>
  )
}

export default Home
